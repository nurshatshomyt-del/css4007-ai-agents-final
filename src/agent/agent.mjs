import { complete } from '../model-client.mjs';

export class AIAgent {
  constructor({ tools = [], maxSteps = 8 } = {}) {
    this.tools = new Map(tools.map(tool => [tool.name, tool]));
    this.maxSteps = maxSteps;
    this.state = {
      status: 'idle',
      steps: 0,
      observations: [],
      errors: []
    };
  }

  async run(userInput) {
    if (typeof userInput !== 'string' || !userInput.trim()) {
      throw new Error('User input cannot be empty');
    }

    this.state = {
      status: 'running',
      steps: 0,
      observations: [],
      errors: []
    };

    const messages = [
      {
        role: 'system',
        content: 'You are an AI Academic Assistant. Use available tools when needed. Explain your final answer clearly.'
      },
      { role: 'user', content: userInput }
    ];

    const definitions = [...this.tools.values()].map(tool => tool.definition);

    try {
      while (this.state.steps < this.maxSteps) {
        this.state.steps++;

        const response = await complete(messages, definitions);

        if (response.toolCalls.length === 0) {
          this.state.status = 'completed';
          return {
            answer: response.text,
            state: this.state
          };
        }

        const assistantToolCalls = response.toolCalls.map((call, index) => ({
          id: `call_${this.state.steps}_${index}`,
          type: 'function',
          function: {
            name: call.name,
            arguments: JSON.stringify(call.arguments)
          }
        }));

        messages.push({
          role: 'assistant',
          content: response.text || null,
          tool_calls: assistantToolCalls
        });

        for (const [index, call] of response.toolCalls.entries()) {
          const tool = this.tools.get(call.name);
          const toolCallId = assistantToolCalls[index].id;

          if (!tool) {
            const error = `Unknown tool: ${call.name}`;
            this.state.errors.push(error);
            messages.push({
              role: 'tool',
              tool_call_id: toolCallId,
              content: error
            });
            continue;
          }

          try {
            const result = await tool.execute(call.arguments);
            this.state.observations.push({
              tool: call.name,
              result
            });

            messages.push({
              role: 'tool',
              tool_call_id: toolCallId,
              content: JSON.stringify(result)
            });
          } catch (error) {
            this.state.errors.push(error.message);
            messages.push({
              role: 'tool',
              tool_call_id: toolCallId,
              content: `Tool execution failed: ${error.message}`
            });
          }
        }
      }

      this.state.status = 'limit_reached';
      return {
        answer: 'Execution step limit reached.',
        state: this.state
      };
    } catch (error) {
      this.state.status = 'failed';
      this.state.errors.push(error.message);
      throw error;
    }
  }
}
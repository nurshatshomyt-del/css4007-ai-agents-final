import 'dotenv/config';
import OpenAI from 'openai';

const apiKey = process.env.LLM_API_KEY || process.env.OPENAI_API_KEY;
const model = process.env.LLM_MODEL || 'gpt-4.1-mini';

let client;

function getClient() {
  if (!apiKey) {
    throw new Error('LLM_API_KEY is missing in .env');
  }

  if (!client) {
    client = new OpenAI({ apiKey });
  }

  return client;
}

export async function complete(messages, tools = []) {
  if (!Array.isArray(messages) || messages.length === 0) {
    throw new Error('Messages must be a non-empty array');
  }

  const request = {
    model,
    messages,
    temperature: 0.2
  };

  if (tools.length > 0) {
    request.tools = tools.map((tool) => {
      if (tool.type === 'function') return tool;

      return {
        type: 'function',
        function: {
          name: tool.name,
          description: tool.description || '',
          parameters: tool.parameters || {
            type: 'object',
            properties: {},
            additionalProperties: false
          }
        }
      };
    });

    request.tool_choice = 'auto';
  }

  try {
    const response = await getClient().chat.completions.create(request);
    const message = response.choices?.[0]?.message;

    if (!message) {
      throw new Error('Empty response from model');
    }

    const toolCalls = (message.tool_calls || []).map((call) => ({
      name: call.function.name,
      arguments: JSON.parse(call.function.arguments)
    }));

    return {
      text: message.content || '',
      toolCalls
    };
  } catch (error) {
    if (error.status === 401) {
      throw new Error('Invalid OpenAI API key');
    }

    if (error.status === 429) {
      throw new Error('API quota exceeded or rate limit reached');
    }

    throw error;
  }
}

import readline from 'node:readline';
import { AIAgent } from './agent/agent.mjs';
import { allTools } from './tools/index.mjs';

const agent = new AIAgent({ tools: allTools, maxSteps: 8 });

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: '\nYou: '
});

console.log('=====================================');
console.log('       AI ACADEMIC ASSISTANT');
console.log('=====================================');
console.log('Ask about courses, deadlines, or study plans.');
console.log('Type "exit" to quit.');

rl.prompt();

rl.on('line', async (line) => {
  const input = line.trim();

  if (!input) {
    rl.prompt();
    return;
  }

  if (['exit', 'quit'].includes(input.toLowerCase())) {
    rl.close();
    return;
  }

  try {
    console.log('\nAssistant: Thinking...');
    const result = await agent.run(input);

    console.log(`\nAssistant: ${result.answer}`);
    console.log(`\n[Status: ${result.state.status} | Steps: ${result.state.steps} | Tool calls: ${result.state.observations.length}]`);
  } catch (error) {
    console.error(`\nError: ${error.message}`);
  }

  rl.prompt();
});

rl.on('close', () => {
  console.log('\nAI Academic Assistant stopped.');
  process.exit(0);
});

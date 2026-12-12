# Final Report

## Fork URL and Final Commit Hash

GitHub repository: https://github.com/nurshatshomyt-del/css4007-ai-agents-final

Final commit hash: To be added after the final commit.

## Demonstrated Level and Functionality

Demonstrated level: A — Advanced Autonomous Multi-Step Agent.

The AI Academic Assistant accepts natural-language requests through a terminal interface. It uses an OpenAI language model to select registered tools, process intermediate results, and continue execution.

Implemented functionality:
- Retrieve the available student courses.
- Retrieve information about a specific course.
- Retrieve academic deadlines.
- Generate a study plan from tasks and available daily study hours.
- Execute multiple model-tool interaction steps.
- Maintain execution state and execution traces.
- Validate tool arguments and permissions.
- Handle tool failures and enforce execution limits.

Academic records are local demonstration data, not live university records.

## Setup and Execution

Requirements:
- Node.js 22 or later.
- npm.
- An OpenAI API key.

Install dependencies using `npm install`.

Create a `.env` file in the project root with the following variables:

LLM_API_KEY=your_api_key
LLM_MODEL=gpt-4.1-mini

Start the application using `npm start`.

Run automated tests using `npm test`.

Run documentation validation using `npm run validate`.

The `.env` file is excluded from Git through `.gitignore`.

## Architecture and Decisions

The application uses Node.js ES modules and the OpenAI JavaScript SDK.

Main components:

- `src/model-client.mjs` — communicates with the OpenAI API.
- `src/agent/agent.mjs` — implements the autonomous execution loop, state management, validation, retries, and stopping conditions.
- `src/tools/academic-tools.mjs` — provides course and deadline tools.
- `src/tools/study-planner.mjs` — generates study schedules.
- `src/tools/index.mjs` — registers available tools.
- `src/cli.mjs` — provides the terminal interface.
- `tests/` — contains automated tests.

The `gpt-4.1-mini` model was selected as a cost-conscious development option.

## Evaluation Results and Limitations

Automated evaluation result: 33 tests passed, 0 failed.

The tests cover:
- Academic tool functionality.
- Study-plan generation.
- Tool argument validation.
- Unauthorized tool requests.
- Prompt injection attempts in untrusted tool output.
- Repeated tool failures and retry limits.
- Execution limits and stopping conditions.
- Agent state and error handling.

Limitations:
- Academic information is demonstration data.
- The study planner uses simplified scheduling logic.
- There is no live university integration or persistent user database.
- Tool-output verification is limited.
- Prompt-injection safeguards cannot guarantee protection against every attack.

## Tool Selection Evidence (C/A)

The model receives structured definitions for four registered tools:

1. `get_student_courses`
2. `get_course_info`
3. `get_course_deadlines`
4. `create_study_plan`

The model selects tools according to the user's natural-language request. The application checks that each selected tool is registered and allowed before execution.

Tool results are returned as observations, allowing subsequent model calls to select additional actions.

## State, Multi-step Trace, and Guardrails (A)

The agent maintains:
- Execution status.
- Number of execution steps.
- Number of tool calls.
- Tool observations.
- Errors.
- Execution trace.
- Stopping reason.

Implemented safeguards include:
- Tool allowlisting.
- Argument validation.
- Approval checks for tools requiring approval.
- Retry limits.
- Maximum execution steps.
- Maximum tool-call count.
- Treatment of tool outputs as untrusted data.
- Explicit completion and failure states.

The current academic tools operate on local demonstration data and do not perform destructive external actions.

## Research Paper and Presentation (A)

Selected paper:

HyperAgent: Planning and Acting over Tool-Schema Hypergraphs for Tool-Use LLM Agents.

Authors: Zian Zhai, Xingyu Tan, Gaowang Zou, Xiaoyang Wang, and Wenjie Zhang.

arXiv identifier: 2608.02650.

The paper studies tool-schema dependencies and multi-step planning for LLM agents. Its Tool-Schema Hypergraph represents relationships between tool inputs and outputs. The framework uses these dependencies to construct task plans and select supporting tools based on the current state.

The paper is relevant because this project also selects tools and uses intermediate observations to continue a task.

The project is an educational implementation and does not reproduce the HyperAgent algorithm or claim equivalent benchmark performance.

The presentation covers the framework architecture, tool dependencies, execution-state updates, and AppWorld evaluation.

## AI Assistance Disclosure

AI assistance was used for technical explanations, implementation suggestions, debugging, test development, documentation preparation, and presentation preparation.

The application and tests were run locally. The student is responsible for understanding and explaining the implementation, design decisions, limitations, and evaluation.
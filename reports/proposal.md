# Project Proposal — Semester Week 10

## Project Title

AI Academic Assistant — Autonomous Multi-Step Study Planning Agent

## Problem Description

University students need to combine course information, academic deadlines, and available study time to organize their work. This application uses an LLM-powered agent to interpret requests, select academic tools, process intermediate results, and produce useful study plans.

The current prototype uses demonstration data stored in the application. It is not connected to an actual university information system.

## Target Users

University students who want to review courses, check deadlines, and organize study tasks.

## Selected Difficulty

A — Advanced: Autonomous Multi-Step Agent.

## Expected Functionality

1. Accept natural-language requests through a terminal interface.
2. Use an LLM to select appropriate tools.
3. Retrieve courses and course information.
4. Retrieve academic deadlines.
5. Generate study schedules.
6. Execute multiple tool calls based on intermediate results.
7. Maintain explicit execution state and traces.
8. Validate tool arguments and permissions.
9. Handle failures and stop safely at configured limits.
10. Verify results before reporting successful completion.

## Proposed Functions

| Function | Purpose | Inputs | Output | Dependencies |
|---|---|---|---|---|
| `complete(messages, tools)` | Communicate with the LLM | Messages, tool definitions | Text and tool calls | OpenAI SDK |
| `AIAgent.run(userInput)` | Execute the agent loop | User request | Answer and execution state | Model client, tools |
| `get_student_courses()` | Retrieve courses | None | Course list | Sample academic data |
| `get_course_info(course_id)` | Retrieve course details | Course ID | Course record or error | Sample academic data |
| `get_course_deadlines(course_id?)` | Retrieve deadlines | Optional course ID | Deadline list | Sample academic data |
| `create_study_plan(tasks, available_hours_per_day)` | Allocate study hours | Tasks and daily capacity | Study schedule | Validation and scheduling logic |
| `validateToolArguments(tool, args)` | Validate tool inputs | Tool and arguments | Validated input or rejection | Tool registry |
| `recordExecutionEvent(event)` | Record observable execution events | Event data | Updated execution trace | Agent state |

## Proposed Agent Tools

- `get_student_courses` — retrieves the available course list.
- `get_course_info` — retrieves details about a selected course.
- `get_course_deadlines` — retrieves deadlines, optionally filtered by course.
- `create_study_plan` — generates a schedule from validated tasks.

The academic tools use local demonstration data. They do not modify external systems. Arbitrary shell execution, credential access, file deletion, and unauthorized external modifications are prohibited. Consequential future integrations would require explicit human approval enforced in application code.

## Model Selection

OpenAI Chat Completions through the official OpenAI JavaScript SDK. The default model is `gpt-4.1-mini`, configurable through `LLM_MODEL`. The API key is stored in `.env` as `LLM_API_KEY` and excluded from Git. Tool permissions, validation, and execution limits are enforced by application code.

## Architecture

```text
User Request
     |
     v
AIAgent / Planner
     |
     v
LLM Tool Selection
     |
     v
Permission and Argument Validation
     |
     v
Tool Execution
     |
     v
Observation and State Update
     |
     v
Continue / Adapt / Stop
     |
     v
Output Verification
     |
     v
Final Answer
```

## Example Requests
1. What courses am I studying, and who teaches CSS4007?
2. Show me the deadlines for my AI Agents course.
3. I have three assignments requiring 2, 3, and 4 hours. I can study 2 hours per day. Create a study plan.
4. Review my courses, find the deadlines, and prepare a study schedule.
## Evaluation Plan
Use automated Node.js tests and CLI demonstrations. The test suite must contain at least twelve tests, including four mandatory guardrail scenarios:
1. Prompt injection in untrusted tool output.
2. Repeated tool failure.
3. Unauthorized action.
4. Execution limit reached.
Other tests will cover tool registration, valid and invalid inputs, multi-step execution, state updates, error handling, stopping conditions, and output verification. API-independent tests should use a mocked model interface. Actual results will be recorded after tests are executed.
## Weekly Milestones
Week	Planned milestone
10	Project definition, proposal, architecture
11	Environment setup and LLM integration
12	Core academic functions and validation
13	Model-callable tools and tool execution
14	Agent workflow, state, research paper selection
15	Guardrails, permissions, failure handling
16	Testing, evaluation, and improvements
17	Final validation, documentation, defense
These are planned milestones. Actual completion dates are documented separately.

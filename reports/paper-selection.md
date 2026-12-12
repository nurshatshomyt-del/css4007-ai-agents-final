# Research Paper Selection — Semester Week 14 (A level)
Title
HyperAgent: Planning and Acting over Tool-Schema Hypergraphs for Tool-Use LLM Agents
Authors
Zian Zhai, Xingyu Tan, Gaowang Zou, Xiaoyang Wang, and Wenjie Zhang.
Original Public Release Date
31 July 2026. First public submission on arXiv:2608.02650. This date is within the required period of 22 June–22 December 2026.
Paper Link
https://arxiv.org/abs/2608.02650
Relevance and Technical Contribution
The paper addresses the difficulty LLM agents face when composing tools into reliable multi-step workflows. A model may select a relevant tool but fail to identify prerequisite tools that provide its required inputs.

The authors introduce a Tool-Schema Hypergraph representing tools, their input and output schemas, and dependencies between tool outputs and inputs. HyperAgent uses this representation to construct a task dependency graph and dynamically select supporting tools based on the current execution state.

After each action, observations update the agent state and can be used to refine the remaining plan. Experiments on AppWorld report improved task completion and reductions in redundant API calls, model interactions, and token consumption compared with selected baselines.

This research is relevant to the AI Academic Assistant because our application also needs to select and sequence tools using intermediate results. The project is a smaller educational implementation and does not claim to reproduce the HyperAgent algorithm.
Figure, Algorithm, or Experiment to Explain
Explain Figure 1: the HyperAgent framework. Describe the Tool Context Graph, Task DAG, state-conditioned Tool Support Subgraph, tool execution, and state update. Explain how missing input requirements are identified and supplied by prerequisite tools.

Then discuss the AppWorld evaluation and reported results. Mention limitations, including dependence on accurate tool-schema dependencies and the difference between benchmark results and reliability in arbitrary real-world environments.

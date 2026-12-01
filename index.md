# Arina Puchkova

Machine learning researcher and engineer in Munich with 5+ years of experience, from product work at a very early-stage startup to research and RL training infrastructure in a dedicated research department. At JetBrains, works on reasoning and tool-use efficiency and continual learning.

Cares deeply about AI safety, from model alignment to designing safe environments that keep models from hacking Hugging Face.

Holds an MSc in Data Science from LMU Munich, with honours.

Fun fact: Won several Social Sciences olympiads and studied Political Science, researching autocratic regimes and electoral fraud before switching fields after learning about transformers in summer 2020.

## Experience

### [JetBrains](https://kairos.jetbrains.com/) — Machine Learning Researcher
August 2024–present · Munich, Germany

- Leads research on reasoning and tool-use efficiency, from hypothesis formation and experiment design to analysis and decisions to iterate, pivot or discontinue a direction.
- Designs and runs distributed RL experiments for code generation and other tasks, including reward design, training environment development and training configuration optimization.
- Designed Kubernetes reward infrastructure for distributed RL training, processing 2 million requests per day at peak with capacity for 250 concurrent pods. Implemented container queuing, health checks and failure recovery, reducing training step time by 15%.
- Develops benchmarks and evaluates model capabilities across tasks; co-authored NeurIPS 2026 research on evaluating general coding capabilities.

**> stack:** Kubernetes, NeMo-RL, Ray, TRL, agentic pipelines, RL environments, sandboxes, GCP, GRPO, PPO, on-policy distillation, post-training, benchmarking, evaluation pipelines

#### Research Intern

- Conducted multi-step RL experiments using execution feedback, doubling the recovery rate on initially failed solutions compared with the base model.
- Improved a Kotlin completion benchmark by 12% through data filtering and data quality scoring.

**> stack:** low-resource languages, data filtration, quality scoring, multi-turn RL, VeRL, Docker

### Ex-Human — Machine Learning Engineer
August 2021–October 2023 · Remote, San Francisco, US

Joined as the 8th hire and went from building an MVP deployed with a bash command on a server to helping scale it into a production system handling millions of messages per month.

- Fine-tuned generative models up to 34B parameters and halved GPT-J and T5 training time using TPUs.
- Deployed and benchmarked models up to 70B parameters with vLLM, TGI and NVIDIA Triton-LLM; configured one-line deployment and maintained complete-response latency below 1.5 seconds per model instance.
- Led open-domain conversation safety work, introducing safety guardrails and dialogue-model alignment to reduce unsafe outputs by 52%.
- Prepared instruction-tuning datasets from open-source and proprietary data.

**> stack:** post-training, TPU, JAX, Qdrant, vLLM, TGI, NVIDIA Triton-LLM, safety, content moderation

**Fun fact:** In 2022, I spent over 700 hours training models and landed in the top 15% of the most active Weights & Biases users. 🥳 [View the collector card](assets/wandb-collector-card.jpg).

### Leroy Merlin — Data Analyst Intern
May–October 2021 · Moscow, Russia

Analyzed search quality metrics and A/B tests, conducted customer interviews, and supported language and recommender models. Helped develop keyword extraction that improved search accuracy by 11%.

## Education

### LMU Munich
October 2023–April 2026 · MSc Data Science, with honours · Overall grade: 1.3  
Thesis: *Multi-turn Reinforcement Learning for Code Generation* · Grade: 1.0

Can a model learn to use execution feedback to improve its code? This thesis compares single-turn and two-turn reinforcement learning on competitive programming problems, giving the two-turn model feedback from running its code before it revises its solution.

After three evaluation attempts, the two-turn model achieved a **19.75% final pass rate vs 17.14%** for the single-turn model, and recovered from **8.4% vs 4.5%** of initially failed attempts. It achieved a higher final pass rate at every difficulty level, using error traces and wrong-output feedback to revise solutions. The largest relative recovery gains included the very hard and extreme difficulty levels. Its recovery advantage persisted through a third attempt, beyond the two-turn training horizon.

[View the thesis poster](assets/thesis-poster.png).

### Université Grenoble Alpes
January 2022 · Advanced Language Processing (ALPS) Winter School 2022

### Higher School of Economics
September 2018–June 2022 · BA Political Science, with honours · Major GPA: 9.36/10  
Minor in Data Analysis · GPA: 10/10. Graduated in the top three of the class.

## Publications

- [Budget Internalization: Fixed-Budget RLVR Trades Test-Time Scaling for In-Budget Accuracy](https://arxiv.org/abs/2611.26172) — arXiv preprint, under review.

  Fixed-budget reinforcement learning with verifiable rewards, using a much smaller training budget than the model had during post-training, can improve accuracy within a small evaluation budget. But it can also limit the model’s ability to use additional test-time tokens to improve its answers.

  For Qwen3.5-4B trained with a 4k token cap, accuracy on AIME 2024/25 (avg@3) changed by **+38.9 percentage points at 4k** test-time tokens and **−35.0 percentage points at 64k**, compared with the base model.

  The effect transfers to out-of-distribution tasks, but varies by task and potentially by difficulty: math reasoning suffers substantially, while question answering is affected less. With a limited budget, the model learns not only to shorten its reasoning, but also to reason more efficiently.

  [View the research poster](assets/paper-budget.webp).
- [Don’t Claim Benchmark-Oriented Optimization Improves General Coding Capability — Diverse Evaluation Is Required](https://arxiv.org/abs/2608.13566) — NeurIPS 2026.

  Does a higher coding benchmark score mean a model has become a better programmer in general? We argue that benchmark optimization can produce task-specific gains that are easy to mistake for broader improvements.

  We evaluated SWE-bench-optimized models on Django method generation, completion and program repair, as well as LiveCodeBench. Across 28 comparisons with the corresponding base models on these other tasks, we observed 18 degradations and 10 improvements; no checkpoint improved on all four tasks.

  In task-specific fine-tuning experiments, the trained task improved in all six settings, but 13 of 18 cross-task comparisons degraded. The takeaway is to evaluate across diverse, relevant tasks before claiming a general improvement in coding capability.

  [View the research poster (PDF)](assets/benchmark-poster.pdf).
- [Fine-Tuning GPT-3 for Russian Text Summarization](https://link.springer.com/chapter/10.1007/978-3-030-90321-3_61) — CoMeSySo 2021, Springer.

## Links

[CV](assets/Arina_Puchkova_Resume.pdf) · [Email](mailto:arina.pchkva@gmail.com) · [Google Scholar](https://scholar.google.com/citations?user=-eq9kNwAAAAJ) · [GitHub](https://github.com/rinapch) · [LinkedIn](https://www.linkedin.com/in/rinapch/)

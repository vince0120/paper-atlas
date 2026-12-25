window.WRITING_EN = [
  {
    "section": "Abstract",
    "title": "Turn an intuition into a testable hypothesis",
    "goal": "Explain why two modalities should alternate and how to test whether they complement each other.",
    "frame": [
      "Define the task",
      "Identify the unknown",
      "Assign distinct roles",
      "Describe the test"
    ],
    "phrases": [
      "Identify the precise uncertainty",
      "Explain how the roles fit together",
      "Describe alternating operations",
      "Limit the generalization claim"
    ],
    "tip": "Abstract · ThinkMorph asks what makes interleaved reasoning useful, then assigns distinct roles to image manipulation and verbal inference. In your abstract, name the control that tests whether the two complement each other."
  },
  {
    "section": "Abstract",
    "title": "Motivate a benchmark with a confound",
    "goal": "Identify the abilities that existing scores conflate and explain how the new items reduce reliance on one of them.",
    "frame": [
      "Name the confound",
      "Explain its effect",
      "Identify the item source",
      "Check task difficulty"
    ],
    "phrases": [
      "Flag two entangled abilities",
      "Identify the question source",
      "Describe a reduced dependency",
      "State the breadth of coverage"
    ],
    "tip": "Abstract · VisualPuzzles uses five puzzle categories to reduce reliance on specialist knowledge and compares them with MMMU. Item selection supports a claim of reduced dependence. Ruling out any role for domain knowledge takes additional evidence."
  },
  {
    "section": "Abstract",
    "title": "Put an unexpected result in context",
    "goal": "Anchor a striking number to a specific model, dataset, and evaluation protocol.",
    "frame": [
      "Set the baseline",
      "Report the change",
      "Add a strong control",
      "Bound the claim"
    ],
    "phrases": [
      "Disclose example selection",
      "Establish a shared protocol",
      "Report both endpoints",
      "Adjust for a known factor"
    ],
    "tip": "Abstract · The one-example RLVR study reports a rise from 36.0% to 73.6% on MATH500, a comparison with a 1.2K-example subset, and gains after correcting for formatting. The authors selected the example, so the result need not hold for an arbitrary sample."
  },
  {
    "section": "Introduction",
    "title": "Move from the task to a concrete failure",
    "goal": "Help readers outside the field identify the input, the expected output, and the point at which existing methods fail.",
    "frame": [
      "Define inputs and outputs",
      "Note an existing strength",
      "Show a failure",
      "Explain the cost of a fix"
    ],
    "phrases": [
      "Connect inputs to outputs",
      "Locate the object in question",
      "Describe a common ambiguity",
      "Identify the annotation cost"
    ],
    "tip": "Introduction · p. 1 · GroundingAgent uses Figure 1 to ask whether a model that can describe a scene can also draw the correct bounding box. It then explains the cost of box annotations. A single failure motivates the question. Estimating its prevalence takes a larger sample."
  },
  {
    "section": "Introduction",
    "title": "Frame the question as a budget decision",
    "goal": "Specify the available strategies, resource limit, and evaluation metric so readers can tell what an improvement would mean.",
    "frame": [
      "Set a resource limit",
      "List the choices",
      "Identify a moderating factor",
      "Preview the test"
    ],
    "phrases": [
      "Divide a limited resource",
      "Balance competing costs",
      "Examine dependence on difficulty",
      "Compare at equal compute"
    ],
    "tip": "§1 Introduction · Snell et al. frame test-time computation as an allocation problem and ask how difficulty affects the choice. If a model estimates difficulty, state whether the estimate counts toward the budget."
  },
  {
    "section": "Introduction",
    "title": "Give the benchmark and method distinct roles",
    "goal": "Show how a new dataset and an algorithm address two facets of the same failure.",
    "frame": [
      "Describe the new setting",
      "Separate two challenges",
      "Map each to a contribution",
      "Explain the joint test"
    ],
    "phrases": [
      "Identify the supporting evidence",
      "Assess evidential support",
      "Preserve important frames",
      "Name the evaluation target"
    ],
    "tip": "Introduction · p. 1 · The long-video study uses EV2-Bench to assess spatiotemporal evidence and DynamicSelect to compress redundant visual information. Explain what the benchmark measures, what the method changes, and how they jointly test the claim."
  },
  {
    "section": "Related work",
    "title": "Distinguish related tasks along one axis",
    "goal": "Compare inputs and the information available at inference to explain which results can transfer across tasks.",
    "frame": [
      "Find the shared goal",
      "List available inputs",
      "Isolate the added challenge",
      "Limit the comparison"
    ],
    "phrases": [
      "Identify a common objective",
      "Specify additional information",
      "Describe online processing",
      "Introduce cross-frame constraints"
    ],
    "tip": "§3.1 · p. 3 · GLUS compares the first-frame mask in VOS, the language query in RefVOS, and the single frame in image segmentation. These input differences explain the need to locate a target across a video and maintain its identity over time."
  },
  {
    "section": "Related work",
    "title": "Identify the mechanism that differs from prior work",
    "goal": "Trace one information pathway through the literature so readers can locate the new operation precisely.",
    "frame": [
      "Summarize the main pipeline",
      "Give a representative example",
      "Identify a difficult input",
      "Introduce the new stage"
    ],
    "phrases": [
      "Acknowledge inherited components",
      "Describe an existing capability",
      "State an input assumption",
      "Locate the new operation"
    ],
    "tip": "§2 closing paragraph · p. 4 · Before introducing its method, RSVP identifies a gap in how detection followed by segmentation handles implicit queries. It then explains how region proposals guide segmentation. Attribute the limitation only to methods that share the relevant assumptions."
  },
  {
    "section": "Related work",
    "title": "Connect two lines of research",
    "goal": "Explain what one approach leaves unresolved and what the next approach costs.",
    "frame": [
      "Summarize direct prediction",
      "Introduce explicit planning",
      "Identify supervision costs",
      "Pose the open question"
    ],
    "phrases": [
      "Describe a direct mapping",
      "Introduce subgoals",
      "Identify a need for process labels",
      "State an unresolved issue"
    ],
    "tip": "§2.1–2.2 · Related Works · ThinkAct reviews vision-language-action models before examining the cost of learning explicit intermediate plans. Both subsections ask how observations lead to actions. The second picks up the question left open by the first."
  },
  {
    "section": "Methods",
    "title": "Define the task before the model interface",
    "goal": "Distinguish the required output, the model’s internal representation, and the decoded prediction.",
    "frame": [
      "Index the inputs",
      "Specify the target",
      "Introduce an intermediate state",
      "Describe decoding"
    ],
    "phrases": [
      "Assign a sequence symbol",
      "Define the time range",
      "Name the target representation",
      "Specify the decoder input"
    ],
    "tip": "§3.1–3.2 · Eqs. 1–2 · GLUS defines the mapping from a video and an expression to per-frame masks in Eq. 1, then introduces LISA’s segmentation token in Eq. 2. Give the intermediate token and the pixel mask distinct symbols."
  },
  {
    "section": "Methods",
    "title": "Trace the information flow across two stages",
    "goal": "Show what the second stage receives and which part of the computation can scale independently.",
    "frame": [
      "Explain the bottleneck",
      "Describe the search",
      "Pass on its output",
      "Define the allocation"
    ],
    "phrases": [
      "Select possible regions",
      "Specify the basis for prediction",
      "Distinguish token budgets",
      "Define the processing scale"
    ],
    "tip": "Abstract · SPARC · SPARC searches a low-resolution input and processes selected regions at higher resolution. Independent budgets make the two stages useful. Specify exactly what information crosses the interface."
  },
  {
    "section": "Methods",
    "title": "Explain two uses of the same labels",
    "goal": "Identify the source and granularity of supervision at each stage so readers can distinguish answer accuracy from reasoning quality.",
    "frame": [
      "Describe the original labels",
      "Build training examples",
      "Generate preference pairs",
      "Specify the supervision level"
    ],
    "phrases": [
      "Add explanations",
      "Generate several solutions",
      "Construct paired examples",
      "Supervise the final result"
    ],
    "tip": "Abstract · two-stage training · Zhang et al. add rationales, then use short answers to judge candidates for DPO. Outcome labels can screen answers. Verifying individual steps still requires process-level checks."
  },
  {
    "section": "Methods",
    "title": "Specify what the loss optimizes",
    "goal": "Identify the paths available during training, the outputs that receive supervision, and the intermediate values used as context.",
    "frame": [
      "Define the policy and inputs",
      "Explain each branch",
      "List objective terms",
      "Identify supervised outputs"
    ],
    "phrases": [
      "Describe tool use",
      "Use the modified input",
      "Constrain departure from a reference",
      "Name the supervised output"
    ],
    "tip": "Eq. 2 · p. 5 · After Eq. 2, VTool-R1 spells out the conditions for using a tool or answering directly. The objective scores the final response. Intermediate tool requests receive no separate optimization term."
  },
  {
    "section": "Experimental setup",
    "title": "Match each task to its data and metrics",
    "goal": "Explain why several datasets are necessary by linking each one to a task and a metric.",
    "frame": [
      "Group by task",
      "Name the test split",
      "Specify the metric",
      "Define the subgroups"
    ],
    "phrases": [
      "Evaluate conditions independently",
      "Group by difficulty",
      "Measure contour precision",
      "Use the published split"
    ],
    "tip": "Datasets and Evaluation Metrics · p. 6 · FastReasonSeg uses JiTBench and RVTBench for video, and ReasonSeg and LLM-Seg40K for images. Interpret the video region and contour scores separately from the two image IoU metrics."
  },
  {
    "section": "Experimental setup",
    "title": "Define metrics so others can reproduce them",
    "goal": "For similarly named metrics, show whether division precedes aggregation and which examples carry greater weight.",
    "frame": [
      "Define the evaluation unit",
      "Specify both counts",
      "State the aggregation order",
      "Handle edge cases"
    ],
    "phrases": [
      "Compute an image-level mean",
      "Sum counts across examples",
      "Assign equal instance weights",
      "Omit invalid observations"
    ],
    "tip": "§4.1 · Metrics · RSVP defines mean per-image IoU and cumulative IoU, which divides the summed intersections by the summed unions. The latter gives greater weight to images with larger unions. State how your implementation handles an empty union."
  },
  {
    "section": "Experimental setup",
    "title": "Specify how capacity and compute are matched",
    "goal": "Make the resource comparison explicit for sparse models, distillation, and inference acceleration.",
    "frame": [
      "State total capacity",
      "Count active parameters",
      "Define matched controls",
      "Report measured costs"
    ],
    "phrases": [
      "Report full model capacity",
      "Count weights active per token",
      "Equalize computation",
      "Time the entire pipeline"
    ],
    "tip": "Abstract · dense comparisons · Time-MoE distinguishes comparisons matched for active parameters from those matched for compute. Hardware and routing overhead also affect latency, so a speed claim requires separate timing measurements."
  },
  {
    "section": "Main results",
    "title": "Choose a comparison that answers the question",
    "goal": "Lead with the most informative comparison, then check whether the pattern holds on another split.",
    "frame": [
      "Set the conditions",
      "Report the scores",
      "Compute the absolute gap",
      "Check a second split"
    ],
    "phrases": [
      "Report an absolute gain",
      "Identify the long-query subset",
      "Describe similar gains",
      "Clarify the scale of the change"
    ],
    "tip": "Image reasoning segmentation · p. 7 · On short ReasonSeg queries, FastReasonSeg-8B and the API version of JiT score 0.746 and 0.618 gIoU. The gap is 0.128, or 12.8 percentage points on a percentage scale. A 12.8% increase would imply a relative change."
  },
  {
    "section": "Main results",
    "title": "Test whether the result survives a backbone change",
    "goal": "Compare each backbone with its own baseline to separate the effect of the method from differences in backbone strength.",
    "frame": [
      "Pair each baseline",
      "Calculate each gain",
      "Check the direction",
      "Limit extrapolation"
    ],
    "phrases": [
      "Use a matched reference",
      "Cover two architectures",
      "Compare effect sizes",
      "Stay within tested conditions"
    ],
    "tip": "Table 2(a) · p. 7 · On ReasonSeg, LaVer raises overall gIoU from 51.53 to 52.89 with SigLIP 2 and from 48.26 to 49.43 with CLIP. Both comparisons show gains. The evidence covers these two encoders."
  },
  {
    "section": "Main results",
    "title": "Use human performance to interpret task difficulty",
    "goal": "Turn model rankings into an interpretable performance gap while keeping evaluation protocols explicit.",
    "frame": [
      "Identify the task",
      "Report the model score",
      "Define the reference",
      "State the remaining challenge"
    ],
    "phrases": [
      "Limit the ranking to tested models",
      "Provide a human comparison",
      "Quantify a shortfall",
      "Identify an area for improvement"
    ],
    "tip": "Abstract · RBench-V · RBench-V reports 25.8% for o3 and 82.3% for humans. When using this comparison, state whether people and models saw the same items, which tools each could use, and how answers were scored."
  },
  {
    "section": "Ablation studies",
    "title": "Isolate a component by replacing it",
    "goal": "Define what each variant actually does, quantify the change, and use a local example to explain the visible effect.",
    "frame": [
      "Identify the full model",
      "Define the replacement",
      "Measure degradation",
      "Connect it to visible changes"
    ],
    "phrases": [
      "Specify a substitute",
      "Hold other conditions constant",
      "Explain the metric direction",
      "Describe visible distortion"
    ],
    "tip": "§4.3 · Table 3 / Figure 6 · VideoScene pairs Table 3 with Figure 6. Removing DDPNet increases FVD from 97.53 to 106.28, indicating worse performance. The authors also explain that a separate variant uses conventional distillation."
  },
  {
    "section": "Ablation studies",
    "title": "Separate stage accuracy from overall accuracy",
    "goal": "When replacing an intermediate input, identify which examples reach the next stage and which population each score describes.",
    "frame": [
      "Name the stage",
      "Replace its input",
      "Define the denominator",
      "Limit the interpretation"
    ],
    "phrases": [
      "Identify the tested step",
      "Supply a reference input",
      "State eligibility conditions",
      "Report full-pipeline accuracy"
    ],
    "tip": "Abstract · selection accuracy · GroundingAgent reports 65.1% average grounding accuracy and roughly 90% candidate-selection accuracy after changing the descriptions. These scores measure different stages. Subtracting them would misstate the component’s contribution."
  },
  {
    "section": "Ablation studies",
    "title": "Compare alternative signals in the same framework",
    "goal": "Test whether the gain depends on the chosen signal or whether any extra weighting would produce it.",
    "frame": [
      "Pose an alternative explanation",
      "Fix the training setup",
      "Replace the signal",
      "Check across models"
    ],
    "phrases": [
      "Standardize training",
      "Change the source of weights",
      "Draw a size-matched control",
      "Check consistency across models"
    ],
    "tip": "NeurIPS 2026 conference poster · §3 · The RECAP poster compares the visual revisit signal with token entropy, logit margin, and hidden-state norm in the same framework. It also tests an equal number of randomly chosen attention heads. The cited results come from the poster’s tables."
  },
  {
    "section": "Mechanism analysis",
    "title": "Define each point and the denominator",
    "goal": "Explain what moving right and up means before discussing overall trends and subgroup differences.",
    "frame": [
      "Define the observation",
      "Label both axes",
      "Report the correlation",
      "Bound the interpretation"
    ],
    "phrases": [
      "Identify the unit of analysis",
      "Specify the conditional denominator",
      "Describe a positive correlation",
      "Restrict the comparison"
    ],
    "tip": "Figure 7 · p. 9 · Each point represents a model. Moving right indicates higher accuracy. Moving up means that a larger share of the model’s errors default to a US context. That share can rise even as the total number of errors falls."
  },
  {
    "section": "Mechanism analysis",
    "title": "Identify when two curves diverge",
    "goal": "Distinguish a plateau in training performance from the point at which test performance stops improving.",
    "frame": [
      "Define the horizontal axis",
      "Locate the plateau",
      "Compare subsequent changes",
      "Check the control curve"
    ],
    "phrases": [
      "Identify a plateau",
      "Report improvement past a threshold",
      "Match the observation window",
      "Locate the divergence"
    ],
    "tip": "Figure 2 · p. 5 · In both one-example RLVR runs, training accuracy plateaus before step 100 while test performance keeps improving. The 1.2K-example comparison cautions against extending this observation to all training scales."
  },
  {
    "section": "Mechanism analysis",
    "title": "Test attention patterns with an intervention",
    "goal": "Link a visual trend to model behavior by specifying exactly when the intervention occurs.",
    "frame": [
      "Observe the attention pattern",
      "Define the intervention point",
      "Keep the prefix fixed",
      "Compare behavior"
    ],
    "phrases": [
      "Hide visual information",
      "Set a cutoff",
      "Retain earlier text",
      "Quantify sensitivity"
    ],
    "tip": "Figures 1–2 · pp. 2–3 · TVC divides each output into eight equal intervals by token count, keeps the prefix, and continues without the image. It interprets the results alongside layer-wise attention curves. A fixed fraction of output length need not correspond to a distinct semantic step."
  },
  {
    "section": "Mechanism analysis",
    "title": "Separate first-try success from sampling coverage",
    "goal": "When the ranking changes with budget, explain what success means in each regime.",
    "frame": [
      "Define a successful sample",
      "Set two budgets",
      "Report the ranking change",
      "Qualify claims about ability"
    ],
    "phrases": [
      "Specify limited sampling",
      "Define success across attempts",
      "Describe a reversal",
      "Limit claims to observed samples"
    ],
    "tip": "Abstract · pass@k · Yue et al. report comparisons where RLVR leads at small k and the base model overtakes it at large k. Specify the sampling and verification protocols. Failure to sample a solution under a finite budget cannot establish that the capability is absent."
  },
  {
    "section": "Visualizations",
    "title": "Pair a segmentation example with a verifiable control",
    "goal": "Use the instruction to identify the target, distinguish selection errors from boundary errors, and connect the example to aggregate results.",
    "frame": [
      "Quote the key cue",
      "Align predictions by column",
      "Classify the error",
      "Connect to dataset scores"
    ],
    "phrases": [
      "Identify the intended object",
      "Point out a competing object",
      "Introduce the reference annotation",
      "Describe mask leakage"
    ],
    "tip": "Figure 1 · p. 1 · RSVP shows predictions alongside annotated masks and reports cIoU with reasoning enabled and disabled. Describe selecting the wrong object separately from missing the boundary of the correct object."
  },
  {
    "section": "Visualizations",
    "title": "Compare attention maps side by side",
    "goal": "Guide readers through the objects, relations, and attributes in one question.",
    "frame": [
      "Fix the image and query",
      "List the visible relations",
      "Compare conditions",
      "Check the color scale"
    ],
    "phrases": [
      "Locate a strong response",
      "Describe a shift in focus",
      "Apply common normalization",
      "Connect the map to the query"
    ],
    "tip": "Figure 1 · p. 1 · CTGR uses the relation between a curtain and a chair to compare no filtering, question filtering, and joint image and question filtering. With independently normalized maps, colors show relative locations of high responses. Their absolute intensities are incomparable."
  },
  {
    "section": "Visualizations",
    "title": "Explain dataset categories with paired examples",
    "goal": "Make the category boundary explicit enough for readers to classify each question themselves.",
    "frame": [
      "Present two examples",
      "Locate available facts",
      "Identify the missing cue",
      "Explain the criterion"
    ],
    "phrases": [
      "Derive a fact from the text",
      "Identify a value in the figure",
      "Establish necessity",
      "Distinguish information sources"
    ],
    "tip": "Figure 2 · p. 3 · SeePhys contrasts physics problems that can be solved from text alone with those that require a diagram. Specify the value or connection that the text omits to show exactly why the image matters."
  },
  {
    "section": "Discussion and limitations",
    "title": "Trace an upstream error to its downstream effect",
    "goal": "Identify the input a method depends on, where it can go wrong, and how to distinguish possible sources of error.",
    "frame": [
      "Name the dependency",
      "Locate the error",
      "Describe the effect",
      "Propose a diagnostic"
    ],
    "phrases": [
      "State a quality dependency",
      "Trace error transmission",
      "Define a risky condition",
      "Test with ideal proposals"
    ],
    "tip": "§6 Limitations · p. 9 · RSVP discusses its dependence on multimodal reasoning and localization quality, along with the potential latency of multiple steps. Use prospective language for diagnostic controls that you have yet to run."
  },
  {
    "section": "Discussion and limitations",
    "title": "Explain how uneven coverage limits a claim",
    "goal": "Distinguish the full scope of a dataset from the coverage of individual tasks and propose a concrete extension.",
    "frame": [
      "State overall coverage",
      "Identify a sparse subset",
      "Limit the claim",
      "Explain how to fill the gap"
    ],
    "phrases": [
      "Identify variation in coverage",
      "Name underserved languages",
      "Define a comparable subset",
      "Preserve review standards"
    ],
    "tip": "§6 Limitations · p. 10 · GaoYao discusses the evaluation date, gaps in domain coverage, and uneven language representation separately. Its coverage of 26 languages overall does not imply that every subtask spans all 26."
  },
  {
    "section": "Discussion and limitations",
    "title": "Consider alternative explanations for a correlation",
    "goal": "Report direction, magnitude, and uncertainty separately. Distinguish a suggestive pattern from evidence of causality.",
    "frame": [
      "Define paired changes",
      "Report the statistic",
      "Identify alternatives",
      "Propose a test"
    ],
    "phrases": [
      "Compare matched changes",
      "Express an association",
      "Acknowledge uncertainty",
      "Exclude a competing factor"
    ],
    "tip": "Figure 6 · p. 9 · Figure 6 relates changes in the number of answers to changes in two types of bias. One comparison yields r = 0.47 and p = 0.146. The evidence for an association is limited, and the results cannot establish that the variables are unrelated."
  },
  {
    "section": "Conclusion",
    "title": "Close a methods paper with one central idea",
    "goal": "Return to the original problem, summarize the key operation and strongest evidence, and identify a measurable next step.",
    "frame": [
      "Restate the constraint",
      "Summarize the design",
      "Recall the evidence",
      "Identify the next test"
    ],
    "phrases": [
      "Explain the source of efficiency",
      "Name a quality to preserve",
      "Identify a constraint",
      "Propose a backbone comparison"
    ],
    "tip": "§5 Conclusion · p. 8 · VideoScene closes with one-step generation, 3D constraints, and structural consistency. It identifies the underlying models as constraints on quality and speed. Evaluate both quality and latency when testing new backbones."
  },
  {
    "section": "Conclusion",
    "title": "Close a benchmark paper with its diagnostic value",
    "goal": "Explain which abilities the benchmark distinguishes and how that distinction changes a judgment.",
    "frame": [
      "Define the dimensions",
      "Give a counterexample",
      "Recommend a use",
      "Specify the next extension"
    ],
    "phrases": [
      "Separate distinct abilities",
      "Identify hidden variation",
      "Recommend scores by subgroup",
      "Name the next setting"
    ],
    "tip": "§5 Conclusion · p. 9 · GaoYao separates general multilingual, cross-cultural, and monocultural tasks. Table 1 shows that the same model can occupy different ranks across the three dimensions. Such counterexamples justify reporting separate scores."
  },
  {
    "section": "Figure and table captions",
    "title": "Fig. 1 · Pair an example with a quantitative result",
    "goal": "Make the question, comparison, and recurring pattern clear from the opening figure alone.",
    "frame": [
      "State the finding",
      "Explain the example panel",
      "Describe the aggregate panel",
      "Identify the control"
    ],
    "phrases": [
      "Introduce the motivation",
      "Describe illustrative outputs",
      "Define a component toggle",
      "Specify a fixed decoder"
    ],
    "tip": "Figure 1 · p. 1 · RSVP pairs instructions and masks with a comparison of cIoU under two reasoning settings. Start the caption by explaining how the panels address one question, then specify the bar chart’s units and splits."
  },
  {
    "section": "Figure and table captions",
    "title": "Fig. 2 · Trace data through the pipeline",
    "goal": "Identify the output of each stage and explain how the pipeline checks its quality.",
    "frame": [
      "Identify the source",
      "Assign annotation roles",
      "Explain how data scale",
      "Identify the final filter"
    ],
    "phrases": [
      "Describe the seed labels",
      "Train a compact labeling model",
      "Expand the dataset",
      "Screen candidate items"
    ],
    "tip": "Figure 2 · p. 5 · VGR uses a large model to produce seed labels, trains a smaller annotator to scale up, and applies rejection sampling and refinement. Write the caption around the figure’s function. Here the second figure describes data construction."
  },
  {
    "section": "Figure and table captions",
    "title": "Fig. 2 · Separate training and inference paths",
    "goal": "Show which weights change, what passes between modules, and which components run at deployment.",
    "frame": [
      "Identify the training signal",
      "Mark frozen components",
      "Name the intermediate state",
      "Explain inference order"
    ],
    "phrases": [
      "Specify fixed weights",
      "Transfer a planning representation",
      "Identify the deployment stage",
      "Describe asynchronous execution"
    ],
    "tip": "Figure 2 · p. 4 · ThinkAct devotes separate panels to learning plans and actions. The two components can run asynchronously at inference. Give a specific update interval only if the implementation defines it or you measured it."
  },
  {
    "section": "Figure and table captions",
    "title": "Make the main table self-contained",
    "goal": "Use a short caption to define the units, aggregation, special markers, and comparison groups.",
    "frame": [
      "State the task and units",
      "Define the summary column",
      "Explain model groups",
      "Decode special markers"
    ],
    "phrases": [
      "Specify percentage units",
      "Define the averaging rule",
      "Explain the dagger symbol",
      "Identify the ranking scope"
    ],
    "tip": "Table 3 · p. 7 · RBench-V specifies percentages, model categories, a long-reasoning marker, and color conventions for the top two scores. For grayscale printing, use bold and underlining and update the caption accordingly."
  }
];

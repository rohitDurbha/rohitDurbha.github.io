/*
  Everything the site says lives in this file.
  Change the text between the quotation marks, save the file and the site updates.

  Figures you can use for the "figure" field
    signal, bars, scatter, boot, grid, route, trails, regression, logistic,
    ab, season, forecast, segments, turnaround

  Colors you can use for the "accent" field
    lilac, mint, peach, sky, butter, rose

  Live previews
    Any entry can show its live site in place of a figure. Add a "preview" with the
    site address and one or more frames. Each frame is a full-page screenshot saved
    in the previews folder, 1280 pixels wide, as WebP or PNG. The "ink" file is an
    optional small grayscale copy that loads faster, and the site works it out from
    the screenshot when it is missing.

  To swap the resume, upload a new PDF named resume.pdf over the old one.
*/
window.SITE = {
  name: "Rohit Durbha",
  resume: "resume.pdf",

  hero: {
    lede: "I'm a data guy extracting useful signals and information from noisy data.",
    intro: "I spent three years at Schneider Electric designing A/B tests and causal measurement across more than four million customer accounts. In May 2026 I finished an M.S. in Data Science at San Jose State University, where I trained GANs to produce data good enough to teach a classifier on its own. These days I also build live dashboards and analytics tools that rebuild themselves from open data every week.",
    figure: "signal",
    accent: "lilac"
  },

  /* kind is "analytics", "research" or "build". Links are optional. */
  entries: [
    {
      id: "city-safety",
      kind: "analytics",
      title: "City Safety",
      body: "City Safety lines up public safety records for San José, Santa Clara County, San Francisco, Seattle, Chicago and New York. Every Sunday a pipeline pulls fire and medical calls, police dispatches, reported crimes and 311 requests from six open data portals. Each count is divided by the 2020 Census population, so cities of very different sizes can share one chart.",
      stats: [
        { value: "155M+", label: "public records counted since 2016 and rebuilt every week" },
        { value: "6", label: "cities and counties compared per 1,000 residents", fill: 6, of: 6 }
      ],
      stack: "Python, Pandas, Socrata SoQL, CKAN API, GitHub Actions, hand-drawn SVG charts",
      links: [
        { label: "Open the live dashboard", url: "https://rohitdurbha.github.io/sj-public-safety-dashboard/" },
        { label: "Read the code", url: "https://github.com/rohitDurbha/sj-public-safety-dashboard" }
      ],
      preview: {
        url: "https://rohitdurbha.github.io/sj-public-safety-dashboard/",
        frames: [
          { label: "Compare", image: "previews/citysafety-1.webp", ink: "previews/citysafety-1-ink.png" },
          { label: "San José", image: "previews/citysafety-2.webp", ink: "previews/citysafety-2-ink.png" }
        ]
      },
      accent: "peach"
    },
    {
      id: "sj-budget",
      kind: "analytics",
      title: "San José budget and compensation",
      body: "This dashboard follows every dollar the City of San José spends on its own people, from base pay and overtime to medical and retirement benefits. It covers seven years and twenty-two departments, compares any two departments side by side and flags the ones where overtime runs past thirty percent of base pay. The data refreshes itself each week from the city's open data portal.",
      stats: [
        { value: "$1.07B", label: "in 2024 compensation across 8,829 city employees" },
        { value: "14.9%", label: "of base pay went to overtime in 2024", fill: 3, of: 20 }
      ],
      stack: "Python, Pandas, Chart.js, GitHub Actions, San José open data, US Census ACS",
      links: [
        { label: "Open the live dashboard", url: "https://rohitdurbha.github.io/sj-budget-dashboard/" },
        { label: "Read the code", url: "https://github.com/rohitDurbha/sj-budget-dashboard" }
      ],
      preview: {
        url: "https://rohitdurbha.github.io/sj-budget-dashboard/",
        frames: [
          { label: "Budget overview", image: "previews/budget-1.webp", ink: "previews/budget-1-ink.png" },
          { label: "Year over year", image: "previews/budget-2.webp", ink: "previews/budget-2-ink.png" },
          { label: "Overtime and waste", image: "previews/budget-3.webp", ink: "previews/budget-3-ink.png" }
        ]
      },
      accent: "mint"
    },
    {
      id: "investo",
      kind: "analytics",
      title: "Investo",
      body: "Investo reconciles holdings and tracks profit and loss across demo portfolios of stocks, funds and bonds. After every US market close a Python and SQLite pipeline replays each portfolio on real prices, prices every bond off the Treasury yield curve and matches the books against a custodian statement. Free language models then write the day's market brief and explain every reconciliation break.",
      stats: [
        { value: "52", label: "stocks, ETFs and bond funds priced after every US market close" },
        { value: "3", label: "portfolios rebuilt from raw prices every trading day", fill: 3, of: 3 }
      ],
      stack: "Python, SQLite, React, Yahoo Finance, US Treasury yield curve, Alpha Vantage, OpenRouter, GitHub Actions",
      links: [
        { label: "Open the live app", url: "https://rohitdurbha.github.io/Investo/" },
        { label: "Read the code", url: "https://github.com/rohitDurbha/Investo" }
      ],
      preview: {
        url: "https://rohitdurbha.github.io/Investo/",
        frames: [
          { label: "Overview", image: "previews/investo-1.webp", ink: "previews/investo-1-ink.png" },
          { label: "Performance", image: "previews/investo-2.webp", ink: "previews/investo-2-ink.png" },
          { label: "Risk", image: "previews/investo-3.webp", ink: "previews/investo-3-ink.png" }
        ]
      },
      accent: "butter"
    },
    {
      id: "thesis",
      kind: "research",
      title: "Synthetic data for class-imbalanced modeling",
      body: "My master's project asked whether a classifier can learn rare classes from data that never existed. I trained AC-GANs on multimodal embeddings of malware samples and used the generated rows to fill in the thin end of a 20-class dataset. The solid bars beside this text are real samples, and the lighter pattern is the synthetic data closing the gap.",
      stats: [
        { value: "90.86%", label: "accuracy with synthetic training data only", fill: 18, of: 20 }
      ],
      stack: "Python, AC-GAN, Word2Vec, TF-IDF, BERT, CVAE, byte-entropy images, MLP, Random Forest, SVM",
      figure: "bars",
      accent: "lilac"
    },
    {
      id: "scientiarec",
      kind: "research",
      title: "Serendipity-aware paper recommendations",
      body: "Most recommenders keep handing researchers papers that look like the ones they already read. I built a BERT-based two-tower attention model over SPECTER2 embeddings with a regularizer that rewards useful surprises. In the figure, the dashed line leaves a reader's home cluster for a relevant paper in a distant one.",
      stats: [
        { value: "97.5%", label: "diversity across recommended papers", fill: 19, of: 20 },
        { value: "92.3%", label: "unexpectedness, ahead of Doc2Vec with KNN, matrix factorization and VAEs", fill: 18, of: 20 }
      ],
      stack: "Python, NLP, SPECTER2, two-tower attention, cosine similarity regularization",
      figure: "scatter",
      accent: "sky"
    },
    {
      id: "toxic-release",
      kind: "research",
      title: "When waste becomes risk",
      body: "Using the EPA's 2024 Toxics Release Inventory, I modeled when an industrial facility reports any on-site release of a toxic chemical. Release totals are mostly zero with a long and heavy tail, which broke a linear model, so I reframed the question as a logistic regression on whether any release happened at all. Production waste, one-time releases, persistent and bioaccumulative chemicals and certain industry sectors all raise the odds. In the figure, each square is a facility that did or did not release, and the curve is the fitted probability between them.",
      stats: [
        { value: "10,560", label: "facility and chemical records from the 2024 inventory" }
      ],
      stack: "R, logistic regression, tidyverse, broom, Quarto",
      links: [
        { label: "Read the paper", url: "https://github.com/rohitDurbha/Modeling-the-Drivers-of-Toxic-Chemical-Release-Occurrence-in-U.S.-Facilities/blob/main/Paper/MATH261A_Paper2.pdf" },
        { label: "Read the code", url: "https://github.com/rohitDurbha/Modeling-the-Drivers-of-Toxic-Chemical-Release-Occurrence-in-U.S.-Facilities" }
      ],
      figure: "logistic",
      accent: "rose"
    },
    {
      id: "nfl-passing",
      kind: "research",
      title: "Passing efficiency and the NFL's best teams",
      body: "This regression study asked whether a team's average expected points added per pass predicts its season score differential. A linear model on 764 team seasons found that every extra tenth of a point of EPA per pass is worth about fifty-seven points of season margin. The figure draws that fitted line through the teams, and the shaded band is the spread that defense, rushing and turnovers still explain.",
      stats: [
        { value: "+57", label: "points of season margin for each extra 0.1 EPA per pass" },
        { value: "0.56", label: "R squared from passing efficiency alone", fill: 11, of: 20 }
      ],
      stack: "R, linear regression, residual diagnostics, Quarto",
      links: [
        { label: "Read the paper", url: "https://github.com/rohitDurbha/How-Passing-Efficiency-Separates-the-NFLs-Best-Teams/blob/main/Paper/report.pdf" },
        { label: "Read the code", url: "https://github.com/rohitDurbha/How-Passing-Efficiency-Separates-the-NFLs-Best-Teams" }
      ],
      figure: "regression",
      accent: "sky"
    },
    {
      id: "savant",
      kind: "build",
      title: "Savant",
      body: "Savant takes a raw table through the whole analyst job on its own. It cleans defects such as sentinel codes and split dates, gives every column a role, builds a dashboard, then forecasts and predicts wherever the data allow. A relationship only reaches the report after it passes five sequential statistical checks. The histogram here keeps resampling, and only the bins inside the dashed gates count as stable.",
      stack: "Python, statistics, forecasting, bootstrap validation, in-browser computation",
      links: [
        { label: "Try Savant", url: "https://rohitdurbha.github.io/savant/" },
        { label: "Read the code", url: "https://github.com/rohitDurbha/savant" }
      ],
      figure: "boot",
      accent: "mint"
    },
    {
      id: "mcp-watcher",
      kind: "build",
      title: "MCP Watcher",
      body: "AI agents trust the tools they are handed, which makes a poisoned tool description a real attack surface. MCP Watcher scans every public MCP server each day, parses source code safely in four languages and pairs rule-based signals with a trained classifier. Each square in the grid is one real attack, and the two hollow squares are the ones it missed.",
      stats: [
        { value: "14 / 16", label: "real attacks against agent tools caught", fill: 14, of: 16 }
      ],
      stack: "Python, Scikit-learn, Tree-sitter, GitHub Actions",
      links: [
        { label: "Open the live scanner", url: "https://rohitdurbha.github.io/mcp-watcher/" },
        { label: "Read the code", url: "https://github.com/rohitDurbha/mcp-watcher" }
      ],
      figure: "grid",
      accent: "peach"
    },
    {
      id: "safestride",
      kind: "build",
      title: "SafeStride",
      body: "Map apps optimize for the fastest walk home, and SafeStride optimizes for the safest one. It plots recent crime data as intensity hot spots and bends each route away from as many of them as it can. A voice agent listens for emergency notes, works out what is happening and marks the spot for other walkers.",
      stack: "Routing on live crime data, Gemini voice agent, open-source map services",
      links: [
        { label: "Open the live app", url: "https://safe-stride-seven.vercel.app" },
        { label: "Read the code", url: "https://github.com/rohitDurbha/safe-stride" }
      ],
      figure: "route",
      accent: "rose"
    }
  ],

  more: {
    title: "More builds",
    items: [
      { name: "CareerPilot", what: "AI agents that score job matches and run mock interviews, built with Node.js, React and TypeScript.", url: "https://careerpilot-demo-plum.vercel.app" },
      { name: "CareerAtlas", what: "A feed of contract and full-time roles from job boards and staffing portals that powers CareerPilot.", url: "https://contract-atlas-amber.vercel.app" },
      { name: "StudyPilot", what: "An attention-aware study assistant that turns a PDF into short sections and switches to flashcards, quizzes or mind maps when focus starts to slip.", url: "https://study-pilot-kohl.vercel.app" },
      { name: "Moat", what: "A free shield for booking pages, shops and job boards that takes away the edge bots get from being fast.", url: "https://rohitdurbha.github.io/moat/" },
      { name: "PromptFence", what: "A prompt-injection firewall for tool-using agents, with fifteen named rules you can test live in the browser.", url: "https://rohitdurbha.github.io/promptfence/" },
      { name: "Filla", what: "A Chrome extension that tailors a resume to each job description and then fills in the application.", url: "https://github.com/rohitDurbha/Filla" }
    ]
  },

  work: {
    id: "experience",
    company: "Schneider Electric",
    role: "Senior Data Analyst",
    place: "Bengaluru, India",
    dates: "May 2021 to August 2024",
    months: 40,
    intro: "For a little over three years I sat between product, engineering and leadership teams, and my job was to make sure launch decisions rested on evidence. That meant sizing which bets were worth testing, designing the experiments, checking the models behind new features and telling the story clearly enough for someone to act on it.",
    accent: "butter",
    /* Each thread opens its own figure. The value is optional. */
    threads: [
      {
        title: "Experiments and holdout groups",
        value: "4M+",
        label: "customer accounts sized for experiment opportunities",
        body: "I partnered with product and engineering teams to work out where an experiment could change a decision, across more than four million customer accounts. From there I designed the A/B tests and holdout groups that turned ambiguous roadmap bets into launch calls a team could measure.",
        caption: "The solid curve is a treatment group pulling away from its control.",
        figure: "ab"
      },
      {
        title: "Causal measurement",
        value: "10M+",
        label: "production records covered by quality and trust metrics",
        body: "I defined quality and trust metrics for machine learning features running on more than ten million production records. Launch readouts used causal measurement, so a seasonal upswing was never mistaken for the effect of a feature.",
        caption: "The dashed line is what the season alone would have done, and the solid band above it is the real effect after launch.",
        figure: "season"
      },
      {
        title: "Model evaluation",
        value: "5M+",
        label: "customer records behind the evaluated models",
        body: "I built evaluation methods for predictive and generative models trained on more than five million customer records, including transformer-based revenue forecasts. The benchmarks gave product teams a clear bar a model had to pass before a feature reached production.",
        caption: "Incoming actuals land inside the forecast band as the months arrive.",
        figure: "forecast"
      },
      {
        title: "Segmentation and pipelines",
        label: "ML-based customer segments fed by multi-tier sales analytics pipelines",
        body: "I built machine learning customer segmentation and the multi-tier sales analytics pipelines that fed it, with large-scale data integration running in Databricks. Segments gave the sales and product teams a shared view of which customers behaved alike.",
        caption: "Centroids settle into place as customers sort into their segments.",
        figure: "segments"
      },
      {
        title: "Dashboards and data stories",
        value: "25%",
        label: "faster decision turnaround across partner product teams",
        body: "I delivered dashboards and executive-ready stories in Tableau and Looker Studio that translated complex behavioral analysis into clear recommendations. Partner product teams reached decisions about a quarter faster once the evidence arrived in a form they could read quickly.",
        caption: "Each pair of bars is one team, with the thin bar showing turnaround before and the solid bar after.",
        figure: "turnaround"
      }
    ],
    toolkit: [
      { group: "Programming", items: "Python, SQL, R, Pandas" },
      { group: "Experimentation", items: "A/B testing, holdout design, causal measurement, hypothesis testing" },
      { group: "Machine learning", items: "Predictive modeling, generative models, model evaluation, Scikit-learn" },
      { group: "Analytics and BI", items: "Tableau, Looker Studio, Chart.js, Databricks, dashboards, data storytelling" },
      { group: "Generative AI", items: "LLM evaluation, prompt engineering, agentic workflows, vector embeddings" }
    ],
    education: [
      "M.S. in Data Science, San Jose State University, 2024 to 2026",
      "B.E. in Computer Science, Ramaiah Institute of Technology, 2017 to 2021"
    ]
  },

  offHours: {
    id: "off-hours",
    title: "Off hours",
    paragraphs: [
      "When the laptop closes I am usually replaying a Pokemon game, catching up on anime or a film, or standing in the cold waiting on a long exposure of the night sky.",
      "The pattern running through this site borrows a little from each of them. It has the chunky pixels of a handheld game, the grain of film and the patience of star trails slowly turning around the pole."
    ],
    figure: "trails",
    accent: "sky"
  },

  contact: {
    id: "contact",
    title: "Say hello",
    body: "I am looking for data science roles where careful experiments and honest models shape real product decisions. The quickest way to reach me is by email.",
    email: "rohitdurbha@gmail.com",
    linkedin: "https://www.linkedin.com/in/rohit-durbha",
    github: "https://github.com/rohitDurbha",
    figure: "signal",
    accent: "mint"
  }
};

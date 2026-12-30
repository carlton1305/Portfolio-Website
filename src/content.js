// Everything the site says lives in this file.
// Edit text, links and numbers here; the 3D room and the desktop read from it.

export const person = {
  name: 'Carlton Subrata',
  tagline: 'Statistics and economics at UBC. I build data pipelines, models and web apps.',
  location: 'Vancouver, BC',
  email: 'carlton1305@gmail.com',
  github: 'https://github.com/carlton1305',
  linkedin: 'https://www.linkedin.com/in/carlton-subrata/',
  resumePdf: 'carlton-subrata-resume.pdf',
};

export const about = [
  'I study Statistics at the University of British Columbia, with a concentration in Economics. I expect to graduate in 2028.',
  'Most of my projects start with a question and a messy dataset: when New York takes cabs, which emails are scams, whether a pension makes people stop working. I take them from raw data to a model or dashboard, and I report the result even when the answer is "no effect".',
  'I work part-time as a machine learning engineer at Athla Labs, preparing video data that trains robots on real-world tasks.',
  'I also build for the web. In summer 2026 I was a full-stack developer on iEye, an eyewear store in PHP and MySQL.',
];

export const skills = [
  ['Languages', 'Python, R, SQL, JavaScript, PHP, Java, HTML/CSS'],
  ['Statistics and machine learning', 'Regression, causal inference, scikit-learn, TensorFlow/Keras, pandas, NumPy'],
  ['Data engineering and BI', 'ETL, Mage AI, BigQuery, Google Cloud Storage, Compute Engine, Tableau'],
  ['Web and databases', 'Node.js, MySQL, PostgreSQL, Git, Vercel'],
];

// Strongest first. The site and its menu follow this order.
// kind: 'data' | 'web' | 'game'
// chart: name of a drawing in src/os/charts.js
// site: live address, if the project is online
// repo: leave out for private repositories
export const projects = [
  {
    id: 'uber',
    name: 'Uber data pipeline',
    kind: 'data',
    year: '2026',
    result: 'Raw New York trip records, cleaned and loaded into BigQuery by a pipeline that runs itself.',
    body: [
      'An end-to-end ETL pipeline for NYC Taxi and Limousine Commission trip data. Files land in Google Cloud Storage, Mage AI transforms them on a Compute Engine VM, and the tables load into BigQuery as a star schema.',
      'A Tableau dashboard reads the warehouse live. Pickups bottom out around 5 AM and peak between 1 and 2 PM, and most of them start in Manhattan.',
    ],
    did: [
      'Modelled 100,000 raw trip records as one fact table and seven dimensions',
      'Prototyped the transforms in pandas, then moved them into Mage',
      'Built the dashboard for hourly demand, vendor revenue and pickup location',
    ],
    tools: 'Python, pandas, Mage AI, Google Cloud Storage, Compute Engine, BigQuery, Tableau',
    images: [
      { src: 'img/uber-dashboard.webp', w: 1499, h: 1199, alt: 'Tableau dashboard with hourly pickups, revenue by vendor and a map of pickups by borough', caption: 'The Tableau dashboard' },
      { src: 'img/uber-star-schema.webp', w: 781, h: 681, alt: 'Star schema with a central fact table linked to seven dimension tables', caption: 'The star schema in BigQuery' },
    ],
    repo: 'https://github.com/carlton1305/Uber-Data-Engineering-Analysis',
  },
  {
    id: 'bcjobs',
    name: 'BC job market analysis',
    kind: 'data',
    year: '2026',
    result: 'BC restaurants and hotels struggle most to hire, even though their pay offers rose faster than average.',
    body: [
      'I used Statistics Canada job vacancy data from 2015 to 2026 to ask which BC industries struggle most to hire, and whether they are raising pay faster. Seven of the 19 industries compared have a vacancy rate above the BC average.',
      'The link between vacancies and wage growth is weak, with a correlation of 0.22. Health care has the most open jobs, about 13,900, and its pay offers only just kept up with prices over ten years.',
    ],
    did: [
      'Cleaned a 292,320-row table in BigQuery and dropped the least reliable estimates',
      'Wrote the SQL to rank industries by vacancy rate and compare their wage growth with the BC average',
      'Turned the findings into three recommendations for a workforce planner, with the limits written down',
    ],
    tools: 'SQL, BigQuery, Python, pandas, Matplotlib',
    chart: 'bcjobs',
    images: [
      { src: 'img/bcjobs-pay.webp', w: 1615, h: 1190, alt: 'Scatter chart of vacancy rate against offered wage growth for 19 BC industries, split by the BC average on each', caption: 'All 19 industries. The hard-to-fill ones, on the right, are split on pay' },
    ],
    repo: 'https://github.com/carlton1305/BC-Job-Market-Analysis',
  },
  {
    id: 'paperfolio',
    name: 'Paperfolio',
    kind: 'web',
    year: '2026',
    result: 'A practice stock trading site: live market prices, real news and pretend money.',
    body: [
      'You start with $1,000, $10,000 or $100,000 of practice money, then buy and sell US stocks and ETFs at the latest price. Each stock page has price charts, company figures and recent headlines.',
      'You can also practise buying puts and calls. Their prices are estimates from the Black-Scholes formula, not live quotes.',
    ],
    did: [
      'Built and deployed the full-stack web app',
      'Developed analysis tools: RSI, MACD, volatility, beta and side-by-side comparison',
      'Implemented accounts with hashed passwords, emailed one-time codes and rate limiting',
    ],
    tools: 'JavaScript, Node.js, PostgreSQL, HTML, CSS',
    images: [
      { src: 'img/paperfolio-stock.webp', w: 1500, h: 1000, alt: 'Paperfolio stock page with a six-month price chart, moving averages and a form to buy or sell', caption: 'A stock page in sample mode, with a made-up company' },
      { src: 'img/paperfolio-compare.webp', w: 1500, h: 1000, alt: 'Paperfolio compare page with one-year returns for two stocks on one chart', caption: 'Comparing two made-up companies over a year' },
    ],
    site: 'https://paperfolio-alpha.vercel.app/',
    repo: 'https://github.com/carlton1305/paperfolio',
  },
  {
    id: 'oas',
    name: 'Pensions and work',
    kind: 'data',
    year: '2026',
    result: 'I expected Old Age Security to push seniors out of work. The data showed no significant effect.',
    body: [
      'A causal study for ECON 398, using 1,524 people aged 60 to 69 from the 2021 Canadian Census. Difference-in-differences compares people who qualify for the pension at 65 with people who do not.',
      'Both groups leave work after 65. The gap between them was not statistically significant. Only about 5% of the sample was ineligible, which limits how much it can detect.',
    ],
    did: [
      'Recoded raw census variables into treatment, timing and outcome',
      'Estimated a baseline model and one with gender, marital status and education',
      'Wrote up which assumptions the data could not test',
    ],
    tools: 'R, dplyr, ggplot2, stargazer',
    chart: 'oas',
    repo: 'https://github.com/carlton1305/Causal-Model-OAS-on-WorkForce',
  },
  {
    id: 'ieye',
    name: 'iEye eyewear store',
    kind: 'web',
    year: '2026',
    result: 'A full online shop for glasses, with a storefront for customers and an admin area for staff.',
    body: [
      'I worked on iEye as a full-stack developer from June to August 2026, in a team of three. Customers browse, search by brand, order and upload proof of payment. Staff manage products, brands, promotions, stores and orders.',
      'The code is private because it belongs to a working business.',
    ],
    did: [
      'Designed a normalized MySQL schema for products, orders and accounts',
      'Built the storefront and the admin dashboard in PHP',
      'Gathered requirements from stakeholders and kept them updated',
    ],
    tools: 'PHP, MySQL, JavaScript, CSS, Git',
    chart: 'ieye',
    isPrivate: true,
  },
  {
    id: 'postgame',
    name: 'Postgame',
    kind: 'web',
    year: '2026',
    result: 'A free chess game review: paste a link and see where the game was won and lost.',
    body: [
      'Paste a Chess.com or Lichess link, or the moves themselves. The Stockfish chess engine checks every position on your own device, so there is no account and no limit on reviews.',
      'Each move gets a label from Brilliant to Blunder, and a coach explains the ones that mattered. You can retry a mistake or play on from any position. The accuracy and game rating scores are estimates.',
    ],
    did: [
      'Ran several copies of the engine side by side to shorten the wait',
      'Labelled moves by how much each one lowered the chance of winning',
      'Fitted the accuracy score to 33 games reviewed by Chess.com, to within about 2.7 points on games left out of the fit',
    ],
    tools: 'JavaScript, HTML, CSS, Stockfish (WebAssembly), Web Workers, Chess.com and Lichess APIs',
    images: [
      { src: 'img/postgame-summary.webp', w: 1500, h: 1000, alt: 'Postgame summary with a chessboard, a graph of the game, accuracy scores and a count of each kind of move', caption: 'The review of a famous game, Paul Morphy at the Paris Opera in 1858' },
      { src: 'img/postgame-coach.webp', w: 1500, h: 1000, alt: 'Postgame coach explaining a queen sacrifice labelled brilliant, beside the board and move list', caption: 'The coach on the queen sacrifice that ends it' },
    ],
    site: 'https://postgame-rho.vercel.app/',
    repo: 'https://github.com/carlton1305/postgame',
  },
  {
    id: 'alzheimers',
    name: "Alzheimer's biomarkers",
    kind: 'data',
    year: '2026',
    result: 'Of 130 possible predictors of cognitive impairment, 17 were enough for a test AUC of 0.86.',
    body: [
      'A STAT 301 group project, built with three classmates. We used spinal fluid proteins, APOE genotype, age and sex from 333 volunteers to predict who was clinically impaired. LASSO logistic regression chose which measurements to keep.',
      'Tau protein was by far the strongest predictor. Genotype and age were not selected, so they added little once the proteins were known. The model missed 9 of the 28 impaired people in the test set, so it is not ready for diagnosis.',
    ],
    did: [
      'Recoded genotype as a count of E4 alleles, because some genotypes had as few as two people',
      'Chose the LASSO penalty with 10-fold cross-validation on the training set only',
      'Tested the final model once on 101 held-out participants, with a 95% confidence interval of 0.78 to 0.94 for the AUC',
    ],
    tools: 'R, tidyverse, glmnet, pROC, caret',
    chart: 'alzheimers',
    images: [
      { src: 'img/alzheimers-predictors.webp', w: 1320, h: 960, alt: 'Chart of the 17 selected predictors by standardized coefficient. Tau is the largest at about 1.4, and Cystatin C is the most negative at about -0.8', caption: 'The 17 predictors LASSO kept. Right of zero means higher odds of impairment' },
    ],
    repo: 'https://github.com/carlton1305/AD_biomakers_tbl_df',
  },
  {
    id: 'life',
    name: 'Life expectancy model',
    kind: 'data',
    year: '2026',
    result: 'Across 134 countries, each extra year of schooling went with 1.8 more years of life.',
    body: [
      'A multiple regression on WHO and UN data for 2007, built with three classmates. The final model explains 68.9% of the variation in life expectancy.',
      'Schooling was the strongest predictor. GDP was not significant at the 5% level once the other factors were in the model, although that changed when one influential country was removed.',
    ],
    did: [
      'Cleaned impossible values and narrowed the panel to one year',
      'Chose the model with best subset selection and F-tests',
      'Checked residuals, collinearity and influential points',
    ],
    tools: 'R, multiple linear regression',
    chart: 'life',
    repo: 'https://github.com/carlton1305/Life-expectancy-inference-model',
  },
  {
    id: 'fraud',
    name: 'Email fraud detection',
    kind: 'data',
    year: '2026',
    result: 'A classifier that caught 97% of scam emails and wrongly flagged 2 real ones out of 1,349.',
    body: [
      'A text classifier that separates fraud from legitimate email. TF-IDF turns each message into weighted words and word pairs, and logistic regression with class weighting makes the call.',
      'Accuracy on 2,386 held-out emails was 98.6%, and the mean F1 score over five folds was 0.986. The dataset has easy patterns, so I would expect lower numbers on real inboxes.',
    ],
    did: [
      'Compared the vocabulary of fraud and normal mail before modelling',
      'Checked precision, recall, F1 and ROC-AUC, with 5-fold cross-validation',
      'Reached 99.8% precision and 97.0% recall on fraud emails',
    ],
    tools: 'Python, scikit-learn, pandas, seaborn',
    chart: 'fraud',
    repo: 'https://github.com/carlton1305/Email-Fraud-Detection',
  },
  {
    id: 'stocks',
    name: 'Equity market analysis',
    kind: 'data',
    year: '2026',
    result: 'Nvidia returned the most by far, and holders sat through a 66% fall to get it.',
    body: [
      'Risk and return for six large tech stocks, from January 2020 to January 2026. I compared yearly return, volatility and the worst peak-to-trough drop for each.',
      'Higher return came with higher volatility for Nvidia. Meta shows the other side: the second-highest volatility and the deepest fall, for a middling return.',
    ],
    did: [
      'Pulled daily adjusted prices with yfinance',
      'Computed annual return, volatility and maximum drawdown',
      'Plotted moving averages and the growth of one dollar',
    ],
    tools: 'Python, pandas, NumPy, Matplotlib, yfinance',
    chart: 'stocks',
    repo: 'https://github.com/carlton1305/Stock-Analysis',
  },
  {
    id: 'lstm',
    name: 'Stock forecasting with LSTM',
    kind: 'data',
    year: '2026',
    result: 'A neural network that follows the trend in Nasdaq, Inc. shares but smooths over the sharp moves.',
    body: [
      'A time-series model that reads the last 60 closing prices of NDAQ and predicts the next one. It trained on daily prices from 2015 through 2023, with the last fifth held back for testing.',
      'The predictions track direction well but sit below the real price for most of the test period and lag sudden jumps.',
    ],
    did: [
      'Built 60-day sliding windows and scaled prices to a 0 to 1 range',
      'Stacked two 50-unit LSTM layers with dropout',
      'Scored the model on mean squared error and plotted predicted against actual',
    ],
    tools: 'Python, TensorFlow/Keras, scikit-learn, yfinance',
    images: [
      { src: 'img/ndaq-lstm.webp', w: 996, h: 547, alt: 'Line chart of actual and predicted NDAQ prices over about 440 test days', caption: 'Actual and predicted price over the test period' },
    ],
    repo: 'https://github.com/carlton1305/Stock-Prediction-Model',
  },
  {
    id: 'coinflip',
    name: 'Coin flip game',
    kind: 'game',
    year: '2025',
    result: 'Call the coin, build a streak, and decide when to cash out.',
    body: [
      'My CPSC 210 project, a desktop game in Java. Every correct call extends the streak, and cashing out offers a choice of two prizes to keep in your bag. The rarest prize only appears after more than five wins in a row.',
      'I rebuilt the rules in JavaScript so you can play it on this computer.',
    ],
    did: ['Separated the game model from the Swing interface', 'Saved and loaded the prize bag as JSON', 'Covered the model with unit tests'],
    tools: 'Java, Swing, JUnit, JSON',
    play: true,
    repo: 'https://github.com/carlton1305/Coin-Flip-Game',
  },
  {
    id: 'minecraft',
    name: 'Minecraft player study',
    kind: 'data',
    year: '2025',
    result: 'Can age predict how long someone plays? No: the error was more than twice the average.',
    body: [
      'A group project for DSCI 100 with data from a UBC research server. We used k-nearest neighbours regression to predict hours played by 63 amateur players from their age.',
      'The typical error was 13.5 hours, while the average player logged 5.9. Many players recorded zero hours and a few played for over 100.',
    ],
    did: ['Tuned the number of neighbours with 5-fold cross-validation', 'Reported the negative result and why the data was hard to model'],
    tools: 'R, tidyverse, tidymodels',
    chart: 'minecraft',
  },
];

// notOnResume: shown on the site but left off the résumé page
export const experience = [
  {
    org: 'Athla Labs',
    role: 'Machine learning engineer (part-time)',
    when: 'Dec 2026 to present',
    points: [
      'Collect and curate video data used to train robots on real-world tasks.',
      'Prepare raw footage for model training through cleaning, labeling, and organizing.',
      'Check data quality and variety across tasks, environments, and camera angles.',
      'Work with the team to refine what data is collected based on training needs.',
    ],
  },
  {
    org: 'iEye',
    role: 'Full-stack developer',
    when: 'Jun 2026 to Aug 2026',
    points: [
      'Built a full-stack e-commerce platform in PHP and MySQL, with a customer-facing storefront and an admin dashboard for managing products, inventory, and orders.',
      'Designed a normalized relational database and wrote the SQL behind products, orders, and user accounts.',
      'Gathered requirements from stakeholders, translated business needs into technical features, and delivered regular progress updates to keep development on schedule.',
      'Coordinated with a team of 3 developers in Git, managing branches and resolving merge conflicts.',
    ],
    project: 'ieye',
  },
  {
    org: 'GILA Langara, Vancouver',
    role: 'Event coordinator',
    when: 'Sep 2023 to Aug 2024',
    notOnResume: true,
    points: [
      'Collected and organized event data from participants, volunteers and staff for internal reporting.',
      'Coordinated timelines and logistics across several events at once and kept everyone told of changes.',
      'Worked between teams and departments to fix problems quickly so events ran on time.',
    ],
  },
];

export const education = [
  { name: 'B.Sc. in Statistics, concentration in Economics', org: 'University of British Columbia', when: 'Aug 2024 to 2028 (expected)' },
  { name: 'Google Advanced Data Analytics Professional Certificate', org: 'Coursera', when: 'Sep 2026', link: 'https://coursera.org/share/3497844857a37320306013cfff5fed04' },
  { name: 'Google Data Analytics Professional Certificate', org: 'Coursera', when: 'Jul 2026', link: 'https://coursera.org/share/0f2d08f6d9dd0f0598686959d97d1441' },
];

// The projects on the résumé, in résumé order. Same wording as resume/carlton-subrata-resume.tex.
export const resumeProjects = [
  { id: 'paperfolio', title: 'Paperfolio: Stock Trading Simulator (Node.js, PostgreSQL)', type: 'Personal project', points: [
    'Built and deployed a full-stack web app for practising stock and options trading with virtual money and real prices.',
    'Developed analysis tools including RSI, MACD, volatility, and beta, with options priced using the Black-Scholes formula.',
    'Implemented secure accounts with hashed passwords, emailed one-time codes, and rate limiting.',
  ] },
  { id: 'uber', title: 'Uber Data Engineering & Analytics Pipeline (ETL, Cloud, BI)', type: 'Personal project', points: [
    'Designed an ETL pipeline that turns 100,000 raw NYC TLC trip records into a star schema with seven dimensions.',
    'Orchestrated it with Mage AI on a Google Compute Engine VM, moving data from Cloud Storage into BigQuery.',
    'Built a live Tableau dashboard showing hourly ride demand, revenue by vendor, and pickup concentration.',
  ] },
  { id: 'bcjobs', title: 'BC Job Market Analysis (SQL, BigQuery, Python)', type: 'Personal project', points: [
    'Cleaned a 292,320-row Statistics Canada table in BigQuery and wrote the SQL comparing job vacancy rates and offered wage growth across 19 BC industries.',
    'Found only a weak link between the two (correlation 0.22), and turned the results into charts and three hiring recommendations.',
  ] },
  { id: 'oas', title: 'Causal Effect of Old Age Security on Labour Supply (R)', type: 'Course project', points: [
    'Estimated whether pension eligibility at 65 leads Canadians to leave the workforce, using a difference-in-differences style model on 1,524 people aged 60–69 from the 2021 Census.',
    'Found no statistically significant effect and documented the identifying assumptions and data limits.',
  ] },
  { id: 'fraud', title: 'Email Fraud Detection (TF-IDF + Logistic Regression)', type: 'Personal project', points: [
    'Built a text classifier with scikit-learn that reached 98.6% accuracy on 2,386 held-out emails.',
    'Achieved 99.8% precision and 97.0% recall on fraud emails, with a mean F1-score of 0.986 in 5-fold cross-validation.',
  ] },
];

// Things on the desk that open a project.
export const deskObjects = [
  { object: 'taxi', project: 'uber', label: 'Uber data pipeline' },
  { object: 'letters', project: 'fraud', label: 'Email fraud detection' },
  { object: 'chart', project: 'stocks', label: 'Equity market analysis' },
  { object: 'glasses', project: 'ieye', label: 'iEye eyewear store' },
  { object: 'coins', project: 'coinflip', label: 'Coin flip game' },
];

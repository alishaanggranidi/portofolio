export type Project = {
  title: string;
  slug: string;
  category: "AI Systems" | "Machine Learning" | "Data Engineering" | "Web Development" | "Automation" | "Research";
  description: string;
  image: string;
  tech: string[];
  github?: string;
  demo?: string;
  role?: string;
  highlights?: string[];
};

export const projects: Project[] = [

  // S2 / 2026
  {
    title: "Pharmacy Service Quality from Online Reviews",
    slug: "pharmacy-service-quality",
    category: "Research",
    description:
    "ICEB 2026 conference paper that measures pharmacy service quality in Indonesia from 27,484 cleaned reviews on Google Maps, Shopee, and Google Play, using aspect-based sentiment analysis across ten service attributes.",
    role: "Co-author and presenter, with Arrief Chandra Setiawan (Universitas Airlangga)",
    highlights: [
      "Presented at the 10th International Conference on Economics and Business (ICEB), Universitas Airlangga, on 12 November 2026.",
      "Labelled 4,100 reviews on ten attributes and three sentiment classes.",
      "Compared SVM, IndoBERTweet, and mDeBERTa-v3 to validate the labels; the best attribute micro F1 was 0.96 against single-annotator labels.",
      "Found that medicine, staff, time, and price are the attributes to improve first.",
      "Google Play has the highest reply rate (97.1%) but the lowest share of substantive replies (41.3%)."
    ],
    tech: [
      "Python",
      "IndoBERTweet",
      "mDeBERTa-v3",
      "SVM",
      "Aspect-Based Sentiment Analysis"
    ],
    image: "/images/projects/pharmacy.jpg",
  },
  {
    title: "Student Dropout Prediction",
    slug: "student-dropout-prediction",
    category: "Machine Learning",
    description:
    "Explainable ensemble that predicts student dropout on the UCI dataset (4,424 students), evaluated without data leakage. Combines Random Forest, XGBoost, and LightGBM with PSO-weighted voting, and explains each prediction with SHAP and counterfactuals.",
    role: "First author, with one co-author and a supervisor (ITS)",
    highlights: [
      "Showed that applying SMOTE before the train/test split inflates Macro-F1 from 0.71 to 0.84 on the same dataset.",
      "Over 10 seeds, matched an XGBoost + SMOTE baseline on Macro-F1 (0.711 vs 0.712) with a small but significant AUC gain (0.895 vs 0.892, p = 0.0028).",
      "Built SHAP explanations, DiCE counterfactuals, and a Streamlit dashboard prototype for advisors."
    ],
    tech: [
      "Python",
      "XGBoost",
      "LightGBM",
      "Borderline-SMOTE",
      "PSO",
      "SHAP",
      "DiCE"
    ],
    image: "/images/projects/dropout.jpg",
  },
  {
    title: "Obfuscation-Resistant SMS Spam Detection",
    slug: "sms-spam-detection",
    category: "Machine Learning",
    description:
    "Lightweight SMS spam classifier that still works when messages are disguised with leetspeak, look-alike characters, or invisible spaces. Combines character n-gram TF-IDF, 20 metadata features, and a text sanitization step, served through a Streamlit app.",
    role: "Main contributor, team of 4 (Master's coursework at ITS)",
    highlights: [
      "Compared 9 models and 3 baselines with nested 10-fold cross validation on 5,160 messages.",
      "The selected linear SVM reached F1 0.956 and raised spam recall from 89.1% to 93.3% over the reference paper's method.",
      "Under 18 simulated obfuscation conditions, F1 dropped by at most 0.80 points.",
      "Trained and tested on each of 10 public SMS corpora, it beat both baselines on 8. Direct transfer to a different dataset without retraining still fails."
    ],
    tech: [
      "Python",
      "Scikit-learn",
      "TF-IDF",
      "LinearSVC",
      "Streamlit"
    ],
    github: "https://github.com/alishaanggranidi/final_project_sms_streamlit",
    demo: "https://deteksi-spam-sms-klp2.streamlit.app/",
    image: "/images/projects/sms.jpg",
  },
  {
    title: "Explainable AI for Software Defect Prediction: A Systematic Review",
    slug: "xai-defect-prediction-review",
    category: "Research",
    description:
    "Systematic literature review of how explainable AI is used in software defect prediction, and how well the explanations themselves are evaluated. Covers 268 primary studies selected from 455 records.",
    role: "Co-author, team of 4 (Master's coursework at ITS)",
    highlights: [
      "Screened records from a database search plus backward and forward snowballing, then scored all 268 studies on five quality criteria.",
      "SHAP (45 studies) and LIME (37) are the most used techniques.",
      "Explanation quality is rarely evaluated separately from predictive performance, and evidence of usefulness to testers is still limited."
    ],
    tech: [
      "Systematic Literature Review",
      "PRISMA",
      "Snowballing",
      "Explainable AI"
    ],
    image: "/images/projects/slr.jpg",
  },

  // 1
  {
    title: "Agentic RAG Chatbot",
    slug: "agentic-rag-chatbot",
    category: "AI Systems",
    description:
    "Multi agent RAG prototype integrating semantic retrieval, structured function calling, and basic personalization. Designed to evaluate response grounding, out of scope detection, and consistency using retrieval pipelines and monitoring tools.",
    tech: [
      "Python",
      "Pinecone",
      "Google ADK",
      "LLM API",
      "Embedding Models",
      "Langfuse"
    ],
    image: "/images/projects/agentic.png",
  },

  // 2
  {
    title: "Breast Cancer Detection (CAD)",
    slug: "breast-cancer-detection",
    category: "Machine Learning",
    description:
    "Undergraduate thesis: computer aided diagnosis research on mammograms (INbreast, 410 images from 108 patients) using EfficientNetV2 B0. Used patient level Group K Fold cross validation so that images from one patient never appear in both training and test data.",
    tech: [
      "Python",
      "TensorFlow / Keras",
      "EfficientNetV2-B0",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn"
    ],
    github: "https://github.com/alishaanggranidi/ta",
    image: "/images/projects/breastcancer.svg",
  },

  // 3
  {
    title: "Emolog – AI Mood Journaling App",
    slug: "emolog",
    category: "AI Systems",
    description:
      "AI based journaling application that classifies user mood from text entries using transformer models. Built with a full stack architecture integrating React, backend services, and a structured NLP pipeline for text preprocessing and inference.",
    tech: [
      "React.js",
      "Next.js",
      "Express.js",
      "PostgreSQL",
      "PyTorch",
      "HuggingFace Transformers",
      "MarianMT",
      "Scikit-learn"
    ],
    demo: "https://youtu.be/Eqh0h5OgEbU?feature=shared",
    image: "/images/projects/emolog.png",
  },

  // 4
  {
    title: "End-to-End AI Implementation Framework",
    slug: "ai-implementation-framework",
    category: "AI Systems",
    description:
    "Internship research project focused on documenting structured AI development workflows within an enterprise setting. Contributed to experimentation tracking, development process analysis, and internal technical reporting.",
    tech: [
      "AI Workflow Research",
      "Experiment Documentation",
      "Cross-Functional Collaboration"
    ],
    image: "/images/projects/aiframework.png",
  },

  // 5
  {
    title: "AI Maturity Assessment",
    slug: "ai-maturity-assessment",
    category: "Data Engineering",
    description:
    "Conducted AI maturity assessment across business units using a structured evaluation framework. Processed survey data, analyzed scoring dimensions, and prepared documentation to support internal strategic planning.",
    tech: [
      "Google Forms",
      "Spreadsheets",
      "Scoring Analysis",
      "Documentation"
    ],
    image: "/images/projects/aimaturity.png",
  },

  // 6
  {
    title: "Web Scraping & ETL Pipeline",
    slug: "etl-pipeline",
    category: "Data Engineering",
    description:
    "Automated ETL pipeline that scraped structured data from multiple web pages, performed cleaning and transformation, and stored outputs in CSV, Google Sheets, and PostgreSQL for further analysis.",
    tech: [
      "Python",
      "BeautifulSoup",
      "Pandas",
      "PostgreSQL",
      "Google Sheets API"
    ],
    github: "https://github.com/alishaanggranidi/etl-pipeline",
    image: "/images/projects/etl.png",
  },

  // 7
  {
    title: "Cellphone Recommendation System",
    slug: "cellphone-recommender",
    category: "Machine Learning",
    description:
    "Hybrid recommendation system combining content based filtering and collaborative filtering approaches. Integrated product specifications and user interaction data to generate personalized smartphone recommendations.",
    tech: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "TensorFlow / Keras"
    ],
    github: "https://github.com/alishaanggranidi/recommender-system",
    image: "/images/projects/recommender.png",
  },

  // 8
  {
    title: "Financial Automation System (Telegram + n8n)",
    slug: "financial-automation-system",
    category: "Automation",
    description:
    "Automated financial recording workflow integrating Telegram Bot API and n8n orchestration. Parsed incoming messages into structured financial records and stored outputs in Google Sheets using scripted transformation logic.",
    tech: [
      "n8n Cloud",
      "Telegram Bot API",
      "Groq",
      "JavaScript",
      "Google Sheets API"
    ],
    image: "/images/projects/automation.png",
  },

  // 9
  {
    title: "Waste Classification CNN",
    slug: "waste-classification-cnn",
    category: "Machine Learning",
    description:
    "Convolutional neural network model for classifying waste images into predefined categories. Trained and exported into multiple deployment formats including SavedModel, TFLite, and TensorFlow.js.",
    tech: [
      "Python",
      "TensorFlow / Keras",
      "TFLite",
      "TensorFlow.js"
    ],
    github: "https://github.com/alishaanggranidi/klasifikasigambar",
    image: "/images/projects/waste.png",
  },

  // 10
  {
    title: "Joypad Journey Booking System",
    slug: "joypad-journey",
    category: "Web Development",
    description:
    "Web based booking application adapted and extended with additional features for reservation management and administrative record tracking using a structured frontend backend flow.",
    tech: [
      "Next.js",
      "JavaScript",
      "HTML",
      "CSS"
    ],
    github: "https://github.com/alishaanggranidi/joypad",
    image: "/images/projects/joypad.png",
  },

  // 11
  {
    title: "Streamlit Data Dashboard",
    slug: "streamlit-data-dashboard",
    category: "Data Engineering",
    description:
    "Interactive data analysis dashboard covering data cleaning, exploratory analysis, visualization, and deployment using Streamlit for lightweight reporting and monitoring.",
    tech: [
      "Python",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Streamlit"
    ],
    github: "https://github.com/alishaanggranidi/Analysis-Bike-Rental",
    demo: "https://analysis-bike-rental-alishaanggranidi.streamlit.app",
    image: "/images/projects/dashboard.png",
  }

];
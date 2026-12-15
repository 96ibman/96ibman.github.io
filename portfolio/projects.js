window.PORTFOLIO_SECTIONS = [
  {
    id: "publication",
    title: "Publication",
    description: "Peer-reviewed IEEE paper.",
    items: [
      {
        slug: "publication-picict",
        title: "Online Recruitment Fraud Detection using ANN",
        subtitle: "IEEE PICICT 2021 (pp. 13-17)",
        image: "/assets/images/portfolio/publication-picict.jpg",
        summary:
          "Classified fraudulent job postings on the EMSCAD dataset using down-sampling, Count Vectorization, and a 3-layer artificial neural network, reaching 93.88% F1.",
        details:
          "Co-authored with A. H. Alzaanin and A. Y. Maghari and presented at the 2021 Palestinian International Conference on Information and Communication Technology (PICICT). On the imbalanced EMSCAD recruitment dataset, the model achieved 91.84% precision, 96.02% recall, and 93.88% F1 score.",
        tags: ["IEEE", "Neural Networks", "NLP", "Python"],
        links: [
          { label: "IEEE Xplore (DOI)", url: "https://doi.org/10.1109/PICICT53635.2021.00015", primary: true }
        ]
      }
    ]
  },
  {
    id: "masters-projects",
    title: "Master's Projects",
    description: "Graduate projects at FAU.",
    items: [
      {
        slug: "htr-vlm",
        title: "Visual Grounding in Handwritten Text Recognition",
        subtitle: "Pattern Recognition Lab · FAU",
        image: "/assets/images/portfolio/htr-vlm.jpg",
        summary:
          "Benchmarked open-weight VLMs (Qwen2-VL, Qwen3-VL) against PaddleOCR and Tesseract on historical and modern handwriting under controlled synthetic degradation.",
        details:
          "Supervised by Dr.-Ing. Vincent Christlein. Built two deterministic multi-tier synthetic degradation pipelines modeling physical aging and imperfect scanning across IAM-HistDB (N=656) and IAM Handwriting (N=2915). VLMs cut Character Error Rate by 2x to 10x, while scaling Qwen3-VL from 2B to 4B gave no gain over Qwen2-VL-2B. Under heavy noise, modern cursive collapsed nonlinearly (WER > 0.50) into prior-driven word hallucinations.",
        tags: ["VLMs", "OCR", "PyTorch", "Computer Vision"],
        links: [
          { label: "Read Report", url: "/assets/papers/htr-vlm-report.pdf", primary: true }
        ]
      },
      {
        slug: "nonogram-sat",
        title: "AI-1 Systems Project (Symbolic AI)",
        subtitle: "KWARC Group · FAU",
        image: "/assets/images/portfolio/nonogram-sat.jpg",
        summary:
          "Six Symbolic AI assignments covering grid search, railway routing, 3-player adversarial search (FAUhalma), SAT Nonogram solving, zbMATH RDF/SPARQL, and PDDL planning.",
        details:
          "Completed with the KWARC group at FAU across six assignments: Clean the Wumpus Cave, Indian railway train routing, 3-player FAUhalma, Solve Nonograms, zbMATH RDF/SPARQL querying, and Escape the Wumpus Cave (PDDL planning). For the presentation and report, I focused on the Nonograms assignment and introduced a geometry-agnostic O(N^3) CNF encoding for rectangular and hexagonal puzzles (100x to 640x speedups).",
        tags: ["Symbolic AI", "Search", "SAT / CNF", "RDF / SPARQL", "PDDL"],
        links: [
          { label: "Nonograms Report", url: "/assets/papers/nonogram-sat-report.pdf", primary: true },
          { label: "Nonograms Slides", url: "/assets/papers/nonogram-sat-slides.pdf" }
        ]
      }
    ]
  },
  {
    id: "masters-seminar",
    title: "Master's Seminar",
    description: "Graduate seminar at FAU.",
    items: [
      {
        slug: "semantic-web-seminar",
        title: "Epistemology: The Semantic Layer of the Web",
        subtitle: "KWARC Group · FAU",
        image: "/assets/images/portfolio/semantic-web-seminar.jpg",
        summary:
          "Formal report and presentation covering the semantic web stack: XML/XSD, RDF, RDFS, SPARQL querying, and SHACL graph validation.",
        details:
          "Completed in the Advanced Seminar on Knowledge Representation and Processing with the KWARC group (Prof. Dr. Michael Kohlhase). Examines how data representation moves from syntactic schemas (XML/XSD) to typed knowledge graphs (RDF/RDFS), declarative queries (SPARQL), and constraint validation (SHACL).",
        tags: ["RDF / RDFS", "SPARQL", "SHACL", "Semantic Web"],
        links: [
          { label: "Read Report", url: "/assets/papers/semantic-web-seminar.pdf", primary: true },
          { label: "Slides", url: "/assets/papers/semantic-web-seminar-slides.pdf" },
          { label: "Course Page", url: "https://kwarc.info/courses/swuv/" }
        ]
      }
    ]
  },
  {
    id: "bachelors-projects",
    title: "Bachelor's Projects",
    description: "Modernized Java B.Eng. projects.",
    items: [
      {
        slug: "dfa-simulator",
        title: "DFA Simulator",
        subtitle: "Automata · Java Desktop App",
        image: "/assets/images/portfolio/dfa-simulator.jpg",
        summary:
          "Interactive desktop app for building, validating, and simulating Deterministic Finite Automata with live state-graph updates and step-by-step string derivations.",
        details:
          "Lets users define transition tables, initial states, and accepting states while automatically verifying totality and determinism. Updates the state diagram live as you edit, traces full input string derivations with the final reached state highlighted, includes sample regular languages, and supports saving/loading custom DFAs.",
        tags: ["Java", "Maven", "Automata", "Desktop"],
        links: [
          { label: "GitHub", url: "https://github.com/96ibman/dfa-simulator", primary: true }
        ]
      },
      {
        slug: "discrete-structures-toolkit",
        title: "Discrete Structures Toolkit",
        subtitle: "Discrete Structures · Java Desktop App",
        image: "/assets/images/portfolio/discrete-structures-toolkit.jpg",
        summary:
          "Interactive desktop toolkit for exploring binary relations, Boolean adjacency matrices, equivalence classes, and function properties.",
        details:
          "Supports defining binary relations over finite sets, inspecting their Boolean adjacency matrices, checking reflexivity, symmetry, transitivity, and equivalence classes, and analyzing functions for injectivity, surjectivity, bijectivity, images/pre-images, and function composition.",
        tags: ["Java", "Maven", "Discrete Math", "Desktop"],
        links: [
          { label: "GitHub", url: "https://github.com/96ibman/discrete-structures-toolkit", primary: true }
        ]
      },
      {
        slug: "java2d-graphics-studio",
        title: "Java2D Graphics Studio",
        subtitle: "Computer Graphics · Java2D Desktop App",
        image: "/assets/images/portfolio/java2d-graphics-studio.jpg",
        summary:
          "Interactive 2D graphics studio covering vector primitives, homogeneous-coordinate affine transformations, and stack-based Turtle Graphics.",
        details:
          "Models coordinate-based vector shapes with styling and serialization, composes 3x3 homogeneous affine transformations (translation, pivot rotation, fixed-point scaling, reflection), and includes a recursive stack-based Turtle Graphics engine for branching drawings.",
        tags: ["Java", "Java2D", "Computer Graphics", "Maven"],
        links: [
          { label: "GitHub", url: "https://github.com/96ibman/java2d-graphics-studio", primary: true }
        ]
      }
    ]
  },
  {
    id: "academia",
    title: "Academia",
    description: "Open-source LaTeX books, Quarto, and course notes.",
    items: [
      {
        slug: "symbolic-ai",
        title: "Symbolic AI: Definitions and Illustrations",
        subtitle: "Open-Source LaTeX Book",
        image: "/assets/images/portfolio/symbolic-ai.jpg",
        summary:
          "Comprehensive LaTeX reference book covering mathematical foundations, search, CSPs, propositional and first-order logic, SAT, description logic, and planning.",
        details:
          "Written as an independent open-source companion for FAU's Symbolic Methods for AI and Artificial Intelligence I courses taught by Prof. Dr. Michael Kohlhase.",
        tags: ["LaTeX", "Logic", "SAT", "Planning"],
        links: [
          { label: "GitHub", url: "https://github.com/96ibman/Symbolic-AI", primary: true }
        ]
      },
      {
        slug: "subsymbolic-ai",
        title: "Sub-Symbolic AI",
        subtitle: "Open-Source LaTeX Book",
        image: "/assets/images/portfolio/subsymbolic-ai.jpg",
        summary:
          "LaTeX companion book covering probability theory, Bayesian networks, HMMs, MDPs, statistical learning, SVMs, neural networks, RL, and NLP.",
        details:
          "Follow-up to Symbolic AI written for FAU's Artificial Intelligence II course, organizing probabilistic reasoning and machine learning fundamentals with clear illustrations.",
        tags: ["LaTeX", "Probability", "ML / RL", "NLP"],
        links: [
          { label: "GitHub", url: "https://github.com/96ibman/Subsymbolic-AI", primary: true }
        ]
      },
      {
        slug: "infovis-quarto",
        title: "Information Visualization Book",
        subtitle: "Quarto Online Book & PDF Summaries",
        image: "/assets/images/portfolio/infovis-quarto.jpg",
        summary:
          "Online Quarto book and PDF summaries covering data types and color scales, multivariate visualization, dimensionality reduction, graph drawing, network analysis, hierarchies, and text visualization.",
        details:
          "Built with Quarto for FAU's Information Visualization course and published on GitHub Pages. Covers color scales, multivariate charts, dimensionality reduction, force-directed and hierarchical graph layouts, edge bundling, centrality metrics (closeness, betweenness, eigenvector, PageRank), community detection, stacked/nested hierarchies, and text visualizations (TextArc, PhraseNet, WordTree, stream graphs), along with JS exercises, math appendices, and downloadable PDF summaries (course summary, formulas, complexities, graph walks, and programming assignments).",
        tags: ["Quarto", "Graph Drawing", "Network Analysis", "JavaScript"],
        links: [
          { label: "Read Book", url: "https://96ibman.github.io/infovis-quarto/", primary: true },
          { label: "PDF Summaries", url: "https://github.com/96ibman/infovis-quarto/tree/main/summaries" },
          { label: "GitHub", url: "https://github.com/96ibman/infovis-quarto" }
        ]
      },
      {
        slug: "prolog-intro",
        title: "Prolog Introduction",
        subtitle: "Open-Source LaTeX Mini-Book",
        image: "/assets/images/portfolio/prolog-intro.jpg",
        summary:
          "A concise LaTeX mini-book introducing logic programming, unification, backtracking, lists, and recursion in Prolog.",
        details:
          "Created to help students in FAU's AI I tutorials get comfortable with declarative thinking and Prolog problem solving.",
        tags: ["Prolog", "Logic Programming", "LaTeX"],
        links: [
          { label: "GitHub", url: "https://github.com/96ibman/prolog-intro", primary: true }
        ]
      },
      {
        slug: "data-engineering-notes",
        title: "Data Engineering Notes",
        subtitle: "Open-Source LaTeX Notes",
        image: "/assets/images/portfolio/data-engineering-notes.jpg",
        summary:
          "Course notes covering ER modeling, SQL, Cypher, database normalization, statistical outlier detection, and multimodal data integration.",
        details:
          "Authored while working as a tutor for Data Engineering with the BIONETS Lab at FAU.",
        tags: ["SQL", "Cypher", "ER Modeling", "LaTeX"],
        links: [
          { label: "GitHub", url: "https://github.com/96ibman/data_engineering_notes", primary: true }
        ]
      },
      {
        slug: "hrc-notes",
        title: "Human-Robot Co-Adaptation Notes",
        subtitle: "Course Lecture & Exercise Notes",
        image: "/assets/images/portfolio/hrc-notes.jpg",
        summary:
          "LaTeX lecture and exercise notes on rehabilitation and assistive robotics, intent detection (EMG, FMG, ultrasound), somatosensory feedback, closed-loop co-adaptation, and embodiment.",
        details:
          "Covers HRI in rehabilitation and assistive robotics (prostheses and exoskeletons), intent detection pipelines, vibrotactile and electrotactile feedback, human-in-the-loop co-adaptation and muscle synergies, user-centered design and neuroergonomics, robot kinematics and dynamics, user study statistics and power analysis, Bayesian causal inference in the Rubber Hand Illusion, and clinical functional assessments (Box & Blocks, SHAP, ACMS, Fugl-Meyer, WMFT).",
        tags: ["Rehab Robotics", "EMG / FMG", "Control", "LaTeX"],
        links: [
          { label: "GitHub", url: "https://github.com/96ibman/lecture-note-human-robot-coadaptation", primary: true }
        ]
      },
      {
        slug: "deeplearning-fau",
        title: "Deep Learning FAU Notes & Code",
        subtitle: "From-Scratch NumPy & PyTorch",
        image: "/assets/images/portfolio/deeplearning-fau.jpg",
        summary:
          "From-scratch NumPy layers, backpropagation, and optimizers (SGD, Momentum, NAG, Adagrad, RMSProp, Adadelta, Adam), plus PyTorch CNN, ResNet, U-Net, and Inception.",
        details:
          "Compiled from FAU's Deep Learning module, combining mathematical derivations with clean implementations in NumPy and PyTorch.",
        tags: ["PyTorch", "NumPy", "CNNs", "Optimization"],
        links: [
          { label: "GitHub", url: "https://github.com/96ibman/DeepLearning-FAU-Python", primary: true }
        ]
      }
    ]
  },
  {
    id: "deep-learning",
    title: "Deep Learning",
    description: "End-to-end, FastAPI, Streamlit, Gradio, Flask.",
    items: [
      {
        slug: "fastapi-sentiment",
        title: "Sentiment Analysis API & App",
        subtitle: "DistilBERT · FastAPI · Streamlit",
        image: "/assets/images/portfolio/fastapi-sentiment.jpg",
        summary:
          "Interactive Streamlit frontend backed by a FastAPI REST API serving Hugging Face DistilBERT (SST-2) for real-time sentiment classification.",
        details:
          "Separates model serving (FastAPI /analyze endpoint deployed on Render) from the interactive Streamlit UI hosted on Hugging Face Spaces.",
        tags: ["FastAPI", "DistilBERT", "Streamlit", "HF Spaces"],
        links: [
          { label: "Live Demo", url: "https://huggingface.co/spaces/Ibrahimnasser/FastAPI_SentimentAnalysis", primary: true },
          { label: "GitHub", url: "https://github.com/96ibman/FastAPI_sentimentAnalysis_Streamlit" }
        ]
      },
      {
        slug: "yolovision",
        title: "YOLOVision Object Detection",
        subtitle: "YOLOv5 · Streamlit · HF Spaces",
        image: "/assets/images/portfolio/yolovision.jpg",
        summary:
          "Real-time object detection web app built with Ultralytics YOLOv5s and Streamlit, optimized for lightweight CPU inference on Hugging Face Spaces.",
        details:
          "Lets users upload images and inspect predicted bounding boxes and class labels in a single forward pass.",
        tags: ["YOLOv5", "PyTorch", "OpenCV", "Streamlit"],
        links: [
          { label: "Live Demo", url: "https://huggingface.co/spaces/Ibrahimnasser/streamlit_yolo", primary: true },
          { label: "GitHub", url: "https://github.com/96ibman/YOLOVision_Streamlit_HuggingFace" }
        ]
      },
      {
        slug: "image-captioning",
        title: "AI Image Captioning",
        subtitle: "BLIP VLM · Gradio · HF Spaces",
        image: "/assets/images/portfolio/image-captioning.jpg",
        summary:
          "Gradio app powered by Hugging Face's pre-trained BLIP vision-language model to generate natural language captions for uploaded images.",
        details:
          "Uses BlipProcessor and BlipForConditionalGeneration to combine visual encoding and text generation in a clean web interface.",
        tags: ["BLIP", "Transformers", "Gradio", "VLM"],
        links: [
          { label: "Live Demo", url: "https://huggingface.co/spaces/Ibrahimnasser/image_captioning", primary: true },
          { label: "GitHub", url: "https://github.com/96ibman/image_captioning_gradio" }
        ]
      },
      {
        slug: "cats-vs-dogs",
        title: "Cats vs. Dogs Classification",
        subtitle: "MobileNetV2 · Streamlit",
        image: "/assets/images/portfolio/cats-vs-dogs.jpg",
        summary:
          "End-to-end transfer learning image classifier using MobileNetV2 with data augmentation, served through a Streamlit web app.",
        details:
          "Trained on the Kaggle Cats vs. Dogs dataset with train/validation/test splitting and deployed as an interactive image classifier.",
        tags: ["MobileNetV2", "Transfer Learning", "Streamlit"],
        links: [
          { label: "Live Demo", url: "https://96ibman-cats-vs-dogs-streamlit-app-uzievd.streamlit.app/", primary: true },
          { label: "GitHub", url: "https://github.com/96ibman/cats-vs-dogs-streamlit" }
        ]
      },
      {
        slug: "flower-recognition",
        title: "Flower Recognition App",
        subtitle: "CNN · Streamlit Cloud",
        image: "/assets/images/portfolio/flower-recognition.jpg",
        summary:
          "Multi-class flower image classification app built with deep learning and deployed live on Streamlit Community Cloud.",
        details:
          "Provides instant species predictions from uploaded flower images through a minimal browser interface.",
        tags: ["Computer Vision", "CNN", "Streamlit"],
        links: [
          { label: "Live Demo", url: "https://96ibman-streamlit-flower-recognition-app-mxpx21.streamlit.app/", primary: true },
          { label: "GitHub", url: "https://github.com/96ibman/streamlit-flower-recognition" }
        ]
      },
      {
        slug: "potato-disease",
        title: "Potato Disease Classification",
        subtitle: "CNN · Flask Web App",
        image: "/assets/images/portfolio/potato-disease.jpg",
        summary:
          "Flask web application serving a convolutional neural network trained to detect plant leaf diseases from images.",
        details:
          "Wraps a custom-trained CNN model in a clean Python Flask backend for local leaf image upload and disease diagnosis.",
        tags: ["Flask", "CNN", "Python", "Computer Vision"],
        links: [
          { label: "GitHub", url: "https://github.com/96ibman/FlaskApp-potato-disease-classification", primary: true }
        ]
      }
    ]
  },
  {
    id: "dev",
    title: "Dev",
    description: "Full-stack and frontend apps.",
    items: [
      {
        slug: "openmacros",
        title: "OpenMacros",
        subtitle: "Node.js · Express · SQLite",
        image: "/assets/images/portfolio/openmacros.jpg",
        summary:
          "Locally hosted macro and meal tracker with full CRUD for foods, ingredients, and recipes, cascading macro recalculations, and an SVG weight trend chart.",
        details:
          "Built with vanilla HTML/CSS/JS on the frontend and a Node.js, Express, and SQLite REST backend with foreign-key integrity and automatic cascading nutrition updates across historical logs.",
        tags: ["Node.js", "Express", "SQLite", "REST API"],
        links: [
          { label: "GitHub", url: "https://github.com/96ibman/OpenMacros", primary: true }
        ]
      },
      {
        slug: "gym-exercises-js",
        title: "Muscle Anatomy Explorer",
        subtitle: "HTML · CSS · JavaScript",
        image: "/assets/images/portfolio/gym-exercises-js.jpg",
        summary:
          "Interactive web tool that helps users find exercises by muscle anatomy with clear visual guidance on body positioning and angles.",
        details:
          "Built in pure HTML, CSS, and vanilla JavaScript and deployed live on Netlify.",
        tags: ["JavaScript", "HTML / CSS", "Netlify"],
        links: [
          { label: "Live Demo", url: "https://gymexercisesjs.netlify.app/", primary: true },
          { label: "GitHub", url: "https://github.com/96ibman/gym-exercises-js" }
        ]
      }
    ]
  },
  {
    id: "other",
    title: "Other",
    description: "Tooling and automation.",
    items: [
      {
        slug: "wortex",
        title: "WorTeX",
        subtitle: "Python MCP Server · LaTeX",
        image: "/assets/images/portfolio/wortex.jpg",
        summary:
          "Python MCP server that connects your preferred LLM to a structured German vocabulary dictionary compiled cleanly with LaTeX.",
        details:
          "Automates adding, organizing, and typesetting new German words through the Model Context Protocol (MCP) inside VS Code with LaTeX Workshop.",
        tags: ["Python", "MCP", "LLMs", "LaTeX"],
        links: [
          { label: "GitHub", url: "https://github.com/96ibman/WorTeX", primary: true }
        ]
      },
      {
        slug: "resume-boilerplate",
        title: "Minimalist Resume Boilerplate",
        subtitle: "YAML · LaTeX Automation",
        image: "/assets/images/portfolio/resume-boilerplate.jpg",
        summary:
          "Data-driven resume generator that separates content (YAML) from presentation (LaTeX) to produce version-controlled PDF resumes in one command.",
        details:
          "Inspired by typesetting automation workflows, making it easy to maintain multiple tailored resume versions cleanly in Git.",
        tags: ["YAML", "LaTeX", "Automation"],
        links: [
          { label: "GitHub", url: "https://github.com/96ibman/resume-boilerplate", primary: true }
        ]
      }
    ]
  }
];

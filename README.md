# 🥜 PeanutGuard AI | Peanut Crop Pest & Disease Detection System

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.x-3776AB?logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/YOLOv8-Object%20Detection-00FFFF?logo=ultralytics&logoColor=black" />
  <img src="https://img.shields.io/badge/Deep%20Learning-CNN%20Based-FF6F00" />
  <img src="https://img.shields.io/badge/Computer%20Vision-OpenCV-5C3EE8?logo=opencv&logoColor=white" />
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Supabase-Backend-3FCF8E?logo=supabase&logoColor=white" />
  <img src="https://img.shields.io/badge/Google%20Gemini-2.5%20Flash-4285F4?logo=google&logoColor=white" />
</p>
 
<p align="center">
  **Project Domain:** Artificial Intelligence | Machine Learning | Deep Learning | Smart Agriculture<br/>
  **Programming Languages:** Python, TypeScript, JavaScript, SQL<br/>
  **Machine Learning Framework:** Ultralytics YOLOv8<br/>
  **AI Model:** YOLOv8n (Nano) for the research training pipeline<br/>
  **Runtime AI:** Google Gemini 2.5 Flash through Lovable AI Gateway<br/>
  **Computer Vision:** OpenCV, NumPy<br/>
  **Frontend:** React 18, Vite, Tailwind CSS, shadcn/ui<br/>
  **Backend & Database:** Supabase, PostgreSQL, Deno Edge Functions<br/>
  **Techniques:** Image Processing, Object Detection, Image Classification, Data Augmentation, Transfer Learning, Multimodal AI<br/>
  **Methods:** Image Resizing, Letterboxing, Normalization, HSV Augmentation, Mosaic, MixUp, IoU, Non-Maximum Suppression<br/>
  **Evaluation Metrics:** Precision, Recall, F1-Score, IoU, mAP@0.5, mAP@0.5:0.95<br/>
  **Development Tools:** VS Code, Git, GitHub, Lovable, Jupyter/Python Environment
</p>

---

## 🌱 1. About This Project

**PeanutGuard AI** is an intelligent peanut crop pest and disease detection project designed to support farmers and agricultural professionals in identifying crop health problems.

Peanut farming can be affected by different pests and diseases that damage leaves, stems, roots, and pods. Early identification of these problems is important for reducing crop losses and improving agricultural productivity.

PeanutGuard combines a web-based image analysis application with a separate YOLOv8 machine-learning training pipeline.

The project has two major technical components:

1. **AI-powered Web Application:** Uses Google Gemini 2.5 Flash through a Supabase Edge Function to analyze uploaded crop images and generate structured findings and recommendations.
2. **YOLOv8 Machine Learning Pipeline:** Contains Python scripts and configuration files for training, preprocessing, predicting, and evaluating a custom peanut pest and disease object-detection model.

The project focuses on identifying eight peanut crop conditions, including pests, diseases, and healthy plants.

## 🎯 2. Problem Statement

Peanut crops are vulnerable to different pests and diseases that can affect plant growth, leaf health, pod development, and final crop yield.

Traditional identification methods often require manual inspection and agricultural expertise. This can make early detection difficult, especially when farmers need to monitor large farming areas.

The objective of this project is to develop an intelligent image-based detection system that can:

- Analyze uploaded peanut crop images.
- Identify visible pests and diseases.
- Detect different peanut crop conditions.
- Display the identified condition and confidence information.
- Provide severity information.
- Generate cultural, chemical, and biological management recommendations.
- Support the development of a dedicated object-detection model using YOLOv8.

## 🎯 3. Project Objectives

- Develop an AI-based peanut crop pest and disease detection system.
- Identify common peanut crop diseases and pests.
- Build a YOLOv8n-based object-detection training pipeline.
- Perform image preprocessing and data augmentation.
- Configure model training using YAML configuration files.
- Generate bounding boxes, class labels, and confidence scores through object detection.
- Evaluate model performance using object-detection metrics.
- Develop a web interface for image upload and analysis.
- Integrate an AI-powered backend using Supabase Edge Functions.
- Provide agricultural recommendations in multiple languages.
- Create a foundation for future offline and mobile model deployment.

## 🐛 4. Target Pest and Disease Classes

The YOLOv8 training configuration defines eight target classes.

| Class ID | Class Name | Category | Scientific Name |
|---:|---|---|---|
| 0 | Early Leaf Spot | Disease | *Cercospora arachidicola* |
| 1 | Late Leaf Spot | Disease | *Phaeoisariopsis personata* |
| 2 | Rust | Disease | *Puccinia arachidis* |
| 3 | Collar Rot | Disease | *Aspergillus niger* |
| 4 | Aphid | Pest | *Aphis craccivora* |
| 5 | Thrips | Pest | *Thrips palmi* |
| 6 | Tobacco Caterpillar | Pest | *Spodoptera litura* |
| 7 | Healthy | Healthy | *Arachis hypogaea* |

### 4.1 Early Leaf Spot

Early Leaf Spot is a fungal disease that causes circular or irregular brown spots on peanut leaves, often surrounded by yellow halos.

### 4.2 Late Leaf Spot

Late Leaf Spot produces dark brown or black spots, especially on the lower surface of peanut leaves. Severe infection can cause premature leaf shedding.

### 4.3 Rust

Rust is a fungal disease characterized by orange-brown pustules on leaf surfaces.

### 4.4 Collar Rot

Collar Rot is a fungal disease that affects the collar region of the plant and can cause seedling wilting and mortality.

### 4.5 Aphids

Aphids are sap-sucking insects that can cause leaf curling, yellowing, and stunted plant growth.

### 4.6 Thrips

Thrips are small insects that feed on plant tissues and may cause leaf discoloration and damage.

### 4.7 Tobacco Caterpillar

The Tobacco Caterpillar is a leaf-feeding pest that can cause significant damage by consuming peanut foliage.

### 4.8 Healthy

This class represents peanut plants without the targeted visible pest or disease symptoms.

## ✨ 5. Key Features

### 5.1 Image Upload

- Upload peanut crop images through the web interface.
- Preview selected images.
- Remove an image and select another before analysis.
- Accept image files through the browser's image upload control.

### 5.2 Three Detection Modes

| Mode | Purpose |
|---|---|
| Insect Identification | Focuses on visible insect pests. |
| Damage Symptom Analysis | Focuses on visible crop damage and disease symptoms. |
| Comprehensive Analysis | Combines pest and disease assessment. |

### 5.3 Peanut Image Relevance Validation

Before performing the main analysis, the runtime AI service checks whether the uploaded image is relevant to peanut crop analysis.

It considers:

- Peanut leaves, stems, flowers, roots, and pods.
- Insects associated with peanut plants.
- Peanut crop damage and disease symptoms.

Unrelated images can be rejected before the main analysis.

### 5.4 Detection Results

The application displays structured information such as:

| Result | Description |
|---|---|
| Detection Type | Pest, disease, healthy, or invalid image classification. |
| Result Title | Name of the identified condition. |
| Scientific Name | Scientific classification, when available. |
| Result Description | Explanation of the detected condition. |
| Severity | Low, medium, or high. |
| Confidence Level | Confidence value returned by the AI service. |
| Cultural Recommendations | Suggested agricultural practices. |
| Chemical Recommendations | Suggested chemical management options. |
| Biological Recommendations | Suggested biological management options. |

### 5.5 Multilingual Interface

The application includes six language options:

- English
- Spanish
- Telugu
- Chinese
- Portuguese
- Hausa

The selected language is managed through React Context.

The selected language is also sent to the backend AI function so that the analysis recommendations can be generated in the requested language.

### 5.6 Technical Documentation

The application includes dedicated documentation sections covering:

- Project abstract
- System overview
- Model architecture
- YOLOv8 training configuration
- Dataset classes
- Performance metrics
- Detection pipeline
- Future enhancements

### 5.7 Interactive User Interface

The frontend includes:

- Responsive navigation
- Animated interface elements
- Image upload controls
- Detection mode selection
- Loading indicators
- Result cards
- Severity badges
- Multilingual navigation

## 🧠 6. Machine Learning Model – YOLOv8n

### 6.1 What is YOLO?

YOLO stands for **You Only Look Once**.

YOLO is a family of real-time object-detection models that identifies objects in images and predicts their locations using bounding boxes.

Unlike basic image classification, object detection can identify:

- What object is present.
- Where the object is located.
- Which class the object belongs to.
- How confident the model is in its prediction.

### 6.2 Why YOLOv8n?

The project uses the YOLOv8n architecture in its training configuration.

The `n` represents the Nano variant.

It is designed to be relatively lightweight compared with larger model variants, making it a suitable starting point for exploring edge and mobile deployment.

### 6.3 Transfer Learning

The training script initializes the model using pretrained YOLOv8 weights:

```python
from ultralytics import YOLO

model = YOLO("yolov8n.pt")
```

Transfer learning means starting with a model that has already learned useful visual features from a larger dataset and adapting it to a new task.

In this project, the training script is configured to fine-tune the pretrained model on the peanut crop dataset.

### 6.4 Object Detection Output

The configured YOLO model is intended to produce:

- Bounding box coordinates.
- Predicted class labels.
- Confidence scores.

These outputs help identify the location and category of detected objects in an image.

## 🔄 7. YOLOv8 End-to-End Machine Learning Workflow

The ML pipeline contains the following stages:

1. Dataset preparation
2. Dataset configuration
3. Image loading
4. Image preprocessing
5. Image resizing and padding
6. Image normalization
7. Data augmentation
8. Loading pretrained YOLOv8n weights
9. Model training
10. Validation
11. Model evaluation
12. Prediction on new images
13. Saving model weights and prediction outputs

### 7.1 Dataset Preparation

The YOLO dataset configuration uses separate folders for:

- Training images
- Validation images
- Testing images
- Corresponding annotation files

The configured split is:

| Dataset Split | Percentage |
|---|---:|
| Training | 80% |
| Validation | 10% |
| Testing | 10% |

The dataset configuration contains approximate image-count statistics, but the complete image dataset is not included in the currently inspected repository tree.

### 7.2 Image Preprocessing

Image preprocessing prepares raw images for model training and inference.

The repository's `preprocess.py` implements the following operations:

**Image Loading**

```python
img = cv2.imread(image_path)
```

OpenCV reads the image in BGR format.

**Image Resizing**

```python
cv2.resize(
    image,
    (new_width, new_height),
    interpolation=cv2.INTER_LINEAR
)
```

Resizing changes image dimensions while preserving the aspect ratio.

**Padding / Letterboxing**

The resized image is placed on a square canvas.

This avoids unnecessary distortion when preparing images for the model's fixed input dimensions.

**Normalization**

```python
image = image.astype(np.float32) / 255.0
```

Pixel values are converted from the 0–255 range to the 0–1 range.

**Tensor Conversion**

The preprocessing utility converts the image into channel-first format and adds a batch dimension.

### 7.3 Data Augmentation

Data augmentation creates modified versions of training images to help the model learn more robust visual patterns.

The configuration includes:

| Technique | Purpose |
|---|---|
| HSV Hue | Changes image hue. |
| HSV Saturation | Changes color saturation. |
| HSV Value | Changes brightness. |
| Rotation | Rotates images within a configured range. |
| Translation | Shifts image positions. |
| Scaling | Changes image size. |
| Horizontal Flip | Flips images horizontally. |
| Vertical Flip | Controls vertical flipping. |
| Mosaic | Combines multiple training images. |
| MixUp | Blends images during training. |

### 7.4 Model Training

The training script uses the Ultralytics YOLO library.

Important training parameters:

| Parameter | Configured Value |
|---|---:|
| Architecture | YOLOv8n |
| Input Image Size | 640 × 640 |
| Number of Classes | 8 |
| Epochs | 100 |
| Batch Size | 16 |
| Learning Rate | 0.01 |
| Optimizer | SGD |
| Momentum | 0.937 |
| Weight Decay | 0.0005 |
| Warmup Epochs | 3 |
| Early Stopping Patience | 20 |

**Epoch:** One complete pass through the training dataset.

**Batch Size:** Number of training samples processed together in one iteration.

**Learning Rate:** Controls how much model parameters are updated during training.

**Optimizer:** An algorithm that updates model parameters to minimize training loss.

**SGD:** Stochastic Gradient Descent, an optimization method used for model training.

**Momentum:** Helps smooth parameter updates and accelerate optimization in consistent directions.

**Weight Decay:** A regularization technique that discourages excessively large model weights.

**Early Stopping:** Stops training when validation performance does not improve for the configured patience period.

### 7.5 Model Evaluation

The project includes an evaluation script that calculates object-detection metrics.

Important metrics:

- Intersection over Union (IoU)
- Average Precision (AP)
- Mean Average Precision (mAP)
- Precision
- Recall
- F1-Score

These metrics help measure how accurately predicted objects match the ground-truth annotations.

### 7.6 Model Prediction

The training script supports prediction on an individual image using a trained YOLO weights file.

The prediction pipeline can produce:

- Detected class
- Scientific name
- Category
- Confidence score
- Bounding box coordinates
- Saved prediction images and text outputs

## 📊 8. Model Performance Metrics

The repository's ML documentation and technical interface report the following YOLOv8n performance values:

| Metric | Reported Value |
|---|---:|
| mAP@0.5 | 91.2% |
| mAP@0.5:0.95 | 84.7% |
| Precision | 93.4% |
| Recall | 89.1% |
| F1-Score | 91.2% |

**Important:** These are values reported in the repository documentation. A trained weights file and complete dataset were not available in the inspected repository tree to independently reproduce or verify these results. They should not be presented as independently validated experimental results without the corresponding evaluation evidence.

### Understanding the Metrics

**Precision**

Measures how many predicted detections are correct.

\[
Precision = \frac{TP}{TP+FP}
\]

**Recall**

Measures how many actual objects are correctly detected.

\[
Recall = \frac{TP}{TP+FN}
\]

**F1-Score**

The harmonic mean of precision and recall.

\[
F1 = 2 \times \frac{Precision \times Recall}{Precision+Recall}
\]

**Intersection over Union (IoU)**

Measures the overlap between a predicted bounding box and the ground-truth bounding box.

\[
IoU = \frac{Area\ of\ Intersection}{Area\ of\ Union}
\]

**Average Precision (AP)**

Measures detection precision across different recall levels for an individual class.

**Mean Average Precision (mAP)**

Calculates the average of AP values across classes.

- mAP@0.5 evaluates detection at an IoU threshold of 0.5.
- mAP@0.5:0.95 averages results across multiple IoU thresholds.

## 🤖 9. AI-Powered Web Application

In addition to the Python-based YOLOv8 training pipeline, the repository includes a React web application.

The currently implemented runtime detection flow uses Google Gemini 2.5 Flash through the Lovable AI Gateway.

### 9.1 Runtime AI Model

**Model:** Google Gemini 2.5 Flash

**Gateway:** Lovable AI Gateway

**Backend:** Supabase Edge Function

The model receives an uploaded image and instructions describing the selected detection mode.

### 9.2 Two-Stage Image Analysis

**Stage 1 – Peanut Image Validation**

The backend first checks whether the uploaded image is relevant to peanut crop analysis.

If the image is unrelated, the application returns an invalid-image result.

**Stage 2 – Pest and Disease Analysis**

For relevant images, the AI service performs the requested analysis and generates structured findings.

The output can include:

- Detection type
- Result title
- Description
- Scientific name
- Severity
- Confidence level
- Cultural recommendations
- Chemical recommendations
- Biological recommendations

### 9.3 Structured JSON Output

The backend uses structured AI responses and parses the returned information into JSON before sending it to the frontend.

This makes it easier for React components to display the result in a consistent format.

### 9.4 Important Difference Between Runtime AI and YOLOv8

The project contains two different model-related components:

| Component | Technology | Purpose |
|---|---|---|
| Runtime image analysis | Gemini 2.5 Flash | Analyzes uploaded images through the web application. |
| Research training pipeline | YOLOv8n | Provides scripts to train and evaluate a dedicated object-detection model. |

The currently implemented web detection page invokes the `analyze-pest` Supabase Edge Function. The inspected code does not show the web application loading the trained YOLOv8 weights directly.

Therefore, the Gemini-powered application and YOLOv8 training pipeline should be described as separate components, not as one already integrated inference pipeline.

## 🏗️ 10. System Architecture

The project has five main layers.

### 10.1 Frontend Layer

**Technologies:** React, TypeScript, Vite, Tailwind CSS.

Responsibilities:

- Display application pages.
- Accept image uploads.
- Allow detection mode selection.
- Manage language selection.
- Invoke backend functions.
- Display detection results.

### 10.2 Backend Layer

**Technology:** Supabase Edge Functions using Deno.

Responsibilities:

- Receive image analysis requests.
- Validate uploaded image relevance.
- Communicate with the AI gateway.
- Process AI responses.
- Return structured results.

### 10.3 AI Processing Layer

**Technology:** Google Gemini 2.5 Flash through Lovable AI Gateway.

Responsibilities:

- Image understanding.
- Peanut image relevance validation.
- Pest and disease analysis.
- Structured recommendation generation.

### 10.4 Database Layer

**Technology:** Supabase PostgreSQL.

The repository includes database migrations for application-related data, profiles, and detection history.

### 10.5 Machine Learning Layer

**Technology:** Python, Ultralytics, YOLOv8, OpenCV, NumPy.

Responsibilities:

- Image preprocessing.
- Dataset configuration.
- Model training.
- Data augmentation.
- Model evaluation.
- Object detection.

## 🔌 11. Supabase Edge Function

The project includes an Edge Function named:

`analyze-pest`

**Runtime:** Deno

**Language:** TypeScript

**Purpose:** Connect the React application to the AI analysis service.

### Request Parameters

| Parameter | Description |
|---|---|
| `image` | Uploaded image represented as a data URL. |
| `detectionType` | Selected analysis mode. |
| `language` | Selected output language. |

### Processing Workflow

1. Receive the request from the frontend.
2. Read the image and detection type.
3. Identify the requested language.
4. Validate the image's relevance to peanut crop analysis.
5. Reject unrelated images.
6. Send relevant images to the Gemini model through the Lovable AI Gateway.
7. Process the structured response.
8. Return the analysis to the frontend.
9. Display the result using the detection result component.

### Environment Variables

The backend uses server-side Supabase configuration and an AI gateway key.

Examples of required secret names:

```text
SUPABASE_URL
SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
LOVABLE_API_KEY
```

Never publish actual secret values in source code, GitHub commits, screenshots, or README files.

## 🧰 12. Technology Stack

| Technology | Purpose |
|---|---|
| Python | Machine Learning development and training scripts. |
| Ultralytics | YOLOv8 model training and inference. |
| YOLOv8n | Lightweight object-detection architecture. |
| OpenCV | Image loading, resizing, and processing. |
| NumPy | Numerical and image-array operations. |
| PyYAML | Reading YAML configuration files. |
| React 18 | Frontend user interface. |
| TypeScript | Type-safe frontend and backend development. |
| JavaScript | Application logic. |
| Vite | Frontend development and build tool. |
| Tailwind CSS | Styling. |
| shadcn/ui | Reusable interface components. |
| Radix UI | Accessible UI primitives. |
| Framer Motion | UI animations. |
| React Router | Application navigation. |
| TanStack React Query | Server-state management. |
| Supabase | Backend services. |
| PostgreSQL | Database. |
| Deno | Edge Function runtime. |
| Google Gemini 2.5 Flash | Runtime image analysis. |
| Lovable AI Gateway | AI model API access. |
| Git | Version control. |
| GitHub | Repository hosting. |
| Lovable | Application development platform. |

## 📂 13. Repository Structure

```text
pest-id-wiz/
│
├── ml/
│   ├── README.md
│   ├── config.yaml
│   ├── train.py
│   │
│   ├── dataset/
│   │   ├── classes.txt
│   │   ├── data.yaml
│   │   └── sample_annotations.csv
│   │
│   └── utils/
│       ├── preprocess.py
│       └── evaluate.py
│
├── public/
│   ├── logo.png
│   ├── placeholder.svg
│   └── robots.txt
│
├── src/
│   ├── assets/
│   │   └── demo-detection-workflow.mp4
│   │
│   ├── components/
│   │   ├── AnimatedSection.tsx
│   │   ├── DetectionResult.tsx
│   │   ├── FloatingLeaves.tsx
│   │   ├── LanguageSelector.tsx
│   │   ├── Navigation.tsx
│   │   │
│   │   ├── technical/
│   │   │   ├── TechSystemOverview.tsx
│   │   │   ├── TechModelArchitecture.tsx
│   │   │   ├── TechTrainingConfig.tsx
│   │   │   ├── TechDatasetDetails.tsx
│   │   │   ├── TechPerformancePipeline.tsx
│   │   │   └── TechOutputRequirements.tsx
│   │   │
│   │   └── ui/
│   │       └── Reusable UI components
│   │
│   ├── contexts/
│   │   └── LanguageContext.tsx
│   │
│   ├── hooks/
│   │
│   ├── integrations/
│   │   └── supabase/
│   │       ├── client.ts
│   │       └── types.ts
│   │
│   ├── lib/
│   │   ├── mockDetection.ts
│   │   └── utils.ts
│   │
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Abstract.tsx
│   │   ├── Detection.tsx
│   │   ├── Technical.tsx
│   │   ├── Index.tsx
│   │   └── NotFound.tsx
│   │
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
│
├── supabase/
│   ├── functions/
│   │   └── analyze-pest/
│   │       └── index.ts
│   │
│   ├── migrations/
│   │   ├── 20251023151321_0391172b-f45f-477a-a9d2-b822ff3d47d7.sql
│   │   └── 20251028010258_d44d6190-a054-4c29-8fd6-52cd96659770.sql
│   │
│   └── config.toml
│
├── .env
├── .gitignore
├── components.json
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── bun.lock
├── bun.lockb
└── README.md
```

*Note: The structure above reflects the inspected repository. The `ml/` directory contains the training scripts and dataset configuration; the complete image dataset and trained model weights were not present in the inspected tree.*

## 🚀 14. Installation and Setup

### Prerequisites

Install the following tools:

- Python 3.x
- Node.js
- npm
- Git
- Visual Studio Code (recommended)

### Part A: Run the Web Application

**Step 1 – Clone the repository**

```bash
git clone https://github.com/Bhuvaneshwari244/pest-id-wiz.git
```

**Step 2 – Navigate to the project**

```bash
cd pest-id-wiz
```

**Step 3 – Install frontend dependencies**

```bash
npm install
```

**Step 4 – Configure environment variables**

Create a local `.env` file with the required Supabase frontend configuration:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Use your own Supabase project values. Do not commit private keys.

**Step 5 – Start the development server**

```bash
npm run dev
```

**Step 6 – Open the application**

Open the local URL displayed in the terminal. Vite commonly uses:

```text
http://localhost:5173
```

**Step 7 – Build the application**

```bash
npm run build
```

**Step 8 – Run lint checks**

```bash
npm run lint
```

### Part B: Set Up the YOLOv8 Training Environment

**Step 1 – Create a Python virtual environment**

```bash
python -m venv peanutguard_env
```

**Step 2 – Activate the environment on Windows**

```bash
peanutguard_env\Scripts\activate
```

**Step 3 – Install ML dependencies**

```bash
pip install ultralytics opencv-python numpy pandas matplotlib scikit-learn pyyaml
```

**Step 4 – Prepare the dataset**

The training configuration expects a YOLO-format dataset.

The expected layout is:

```text
ml/dataset/
│
├── data.yaml
├── classes.txt
│
├── images/
│   ├── train/
│   ├── val/
│   └── test/
│
└── labels/
    ├── train/
    ├── val/
    └── test/
```

Images must have corresponding YOLO-format annotation files.

**Important configuration note:** The current `ml/config.yaml` uses `dataset/data.yaml` as its dataset path, while the committed configuration file is located at `ml/dataset/data.yaml`. Before training from the repository root, update the dataset path in `ml/config.yaml` to `ml/dataset/data.yaml` and ensure the dataset root inside `data.yaml` points to the actual image and label folders.

**Step 5 – Start training**

From the repository root, after correcting the dataset paths:

```bash
python ml/train.py --config ml/config.yaml --epochs 100 --batch 16
```

**Step 6 – Resume training**

```bash
python ml/train.py --config ml/config.yaml --resume runs/detect/peanutguard/weights/last.pt
```

**Step 7 – Evaluate the trained model**

```bash
python ml/train.py --config ml/config.yaml --mode eval --model runs/detect/peanutguard/weights/best.pt
```

**Step 8 – Predict on a new image**

```bash
python ml/train.py --config ml/config.yaml --mode predict --model runs/detect/peanutguard/weights/best.pt --image path/to/image.jpg
```

The model weights are generated during training. They are not included in the currently inspected repository tree.

## 📈 15. Expected Benefits

The project is designed to support agricultural crop monitoring through:

- AI-assisted pest identification.
- Peanut disease analysis.
- Early recognition of visible crop problems.
- Structured image analysis.
- Confidence and severity information.
- Agricultural management recommendations.
- A dedicated object-detection training workflow.
- Potential future offline and mobile inference.

AI-generated findings should be verified by qualified agricultural experts before applying pesticides or making important crop-management decisions.

## 🔮 16. Future Enhancements

- Complete and integrate the peanut crop image dataset.
- Train and validate the YOLOv8n model using documented experimental procedures.
- Integrate trained YOLOv8 weights directly into the web application.
- Add bounding-box visualization to the runtime application.
- Improve model performance through hyperparameter tuning.
- Compare YOLOv8n with larger YOLO model variants.
- Add more peanut pest and disease categories.
- Add image-based disease severity estimation.
- Implement offline detection.
- Develop Android and iOS applications.
- Add GPS-based disease monitoring.
- Build dashboards for pest and disease trends.
- Expand support for regional languages.
- Improve authentication and user-specific detection history.
- Deploy the application for agricultural users.

## 🎓 17. Skills Demonstrated

This project demonstrates practical exposure to:

**Machine Learning & Deep Learning**
- Machine Learning fundamentals
- Deep Learning concepts
- Transfer Learning
- YOLOv8
- Object Detection
- Model Training
- Model Evaluation

**Computer Vision**
- Image Loading
- Image Resizing
- Letterboxing
- Image Normalization
- Data Augmentation
- Bounding Box Processing
- Image Inference

**Python Development**
- Python
- NumPy
- OpenCV
- YAML Configuration
- Python Functions
- Command-Line Arguments

**Web Development**
- React
- TypeScript
- JavaScript
- Vite
- Tailwind CSS
- Responsive UI Development

**Backend & Cloud**
- Supabase
- PostgreSQL
- Deno Edge Functions
- API Integration
- JSON Processing
- Environment Configuration

**AI Integration**
- Google Gemini
- Multimodal AI
- Prompt Engineering
- Structured AI Responses

**Development Tools**
- Visual Studio Code
- Git
- GitHub
- Lovable

## 🏁 18. Conclusion

PeanutGuard AI demonstrates how Artificial Intelligence, Machine Learning, Deep Learning, and Computer Vision can be applied to agricultural challenges.

The project combines a Gemini-powered web application with a separate YOLOv8n training pipeline for peanut crop pest and disease detection.

The web application supports image upload, peanut image validation, AI-based analysis, structured results, severity information, and agricultural recommendations.

The Python training pipeline provides the foundation for building a dedicated object-detection model through preprocessing, augmentation, transfer learning, training, prediction, and evaluation.

Together, these components provide a foundation for developing intelligent agricultural monitoring solutions and exploring future real-time and offline crop detection systems.

## 👩‍💻 19. About Me

**Bhuvaneshwari Rebba**

Aspiring Data Analyst | Machine Learning | Data Science | Artificial Intelligence | Python | SQL | Power BI

I am passionate about learning and developing practical solutions using Data Analytics, Machine Learning, Artificial Intelligence, and modern technologies.

This project reflects my interest in applying AI and Computer Vision to real-world agricultural problems.

🔗 **GitHub Profile:** [Bhuvaneshwari244](https://github.com/Bhuvaneshwari244)

🔗 **Project Repository:** [PeanutGuard AI – Pest ID Wiz](https://github.com/Bhuvaneshwari244/pest-id-wiz)

---

⭐ If you find this project useful, feel free to explore the repository and give it a star!

**Learn | Build | Innovate | Analyze | Improve**

#PeanutGuard #PestDetection #DiseaseDetection #MachineLearning #DeepLearning #YOLOv8 #ComputerVision #ArtificialIntelligence #SmartAgriculture #Python #React #Supabase

# RetinaAI --- Diabetic Retinopathy Detection

An AI-powered web application that analyzes a retinal fundus photograph
and predicts the likely diabetic retinopathy (DR) severity class using a
trained **EfficientNetB0** deep-learning model.

The project combines: - **TensorFlow / Keras** for loading and running
the trained image-classification model. - **FastAPI** for exposing the
model through a REST API. - **React** for the web interface, where a
user uploads an image and views the prediction.

> **Medical disclaimer:** This is an educational and experimental
> machine-learning project. Its output is not a medical diagnosis and
> must not be used to make treatment decisions. A qualified eye-care
> professional must assess a patient's condition.

------------------------------------------------------------------------

## 1. What does this project do?

The application accepts a retinal fundus image (a photograph of the back
of the eye), sends it to the backend, and uses the trained
EfficientNetB0 model to classify the image into one of five categories.

### Supported prediction classes

    Class ID Class
  ---------- ------------------
           0 No DR
           1 Mild
           2 Moderate
           3 Severe
           4 Proliferative DR

The result panel displays: - The predicted class. - The model's
confidence for that prediction. - The probability score for each of the
five classes.

The confidence and class probabilities are model outputs. They should
not be interpreted as a clinically validated probability that a patient
has a particular condition.

## 2. How does it work?

``` text
User
 |
 | Selects a retinal image
 v
React frontend
 |
 | Sends image as multipart/form-data
 v
FastAPI backend (/predict)
 |
 | Opens and prepares the image
 v
TensorFlow / Keras
 |
 | EfficientNetB0 predicts class scores
 v
FastAPI backend
 |
 | Returns JSON prediction
 v
React frontend
 |
 | Displays predicted class, confidence,
 | and all class probabilities
 v
User
```

### Main technologies

  Technology           Purpose
  -------------------- ----------------------------------------
  Python               Backend and model integration
  TensorFlow / Keras   Loading and running the trained model
  EfficientNetB0       Image classification architecture
  FastAPI              Prediction API
  Pillow               Reading and processing uploaded images
  React                Frontend user interface
  JavaScript and CSS   Frontend logic and styling
  Vite                 React development server

## 3. Project structure

The project is expected to have this structure:

``` text
diabetic-retinopathy-app/
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── model.py
│   │   └── schemas.py
│   │
│   ├── models/
│   │   ├── diabetic_retinopathy_efficientnet.keras
│   │   └── metadata.json
│   │
│   └── requirements.txt
│
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    ├── package.json
    └── ...
```

**Important files:** - `backend/app/main.py` --- creates the FastAPI
application and defines the API endpoints. - `backend/app/model.py` ---
loads the trained Keras model and performs prediction. -
`backend/models/diabetic_retinopathy_efficientnet.keras` --- the trained
model file required for predictions. - `backend/models/metadata.json`---
records information about the model; the current inference code may not
load this file. - `frontend/src/App.jsx` --- handles image selection,
API requests, and displaying prediction results. -
`frontend/src/App.css` --- styles the user interface.

If your local folder names differ, use your actual project structure.
The model path in `model.py` must point to the actual `.keras` file.

## 4. Requirements

Install or have the following available:

-   Python **3.12** recommended for this setup.
-   `uv` for Python environment and package management.
-   Node.js and npm.
-   The trained model file: `diabetic_retinopathy_efficientnet.keras`.

Check your installations:

``` powershell
python --version
uv --version
node --version
npm --version
```

## 5. Backend setup and execution

Open PowerShell and move into the backend directory:

``` powershell
cd path\to\diabetic-retinopathy-app\backend
```

### Step 1 --- Create a virtual environment

``` powershell
uv venv --python 3.12
```

Activate it:

``` powershell
.\.venv\Scripts\Activate.ps1
```

If PowerShell blocks activation, you can either adjust your PowerShell
execution policy according to your machine's security requirements or
run commands through the environment's Python executable directly.

### Step 2 --- Install Python dependencies

If `requirements.txt` exists:

``` powershell
uv pip install -r requirements.txt
```

Otherwise, install the packages directly:

``` powershell
uv pip install fastapi "uvicorn[standard]" tensorflow pillow numpy python-multipart
```

A suitable `requirements.txt` for this backend is:

``` text
fastapi
uvicorn[standard]
tensorflow
pillow
numpy
python-multipart
```

### Step 3 --- Verify the environment

``` powershell
python -c "import sys; print(sys.executable); import tensorflow; from PIL import Image; print('Backend dependencies are available.')"
```

Make sure the printed Python executable is inside the backend `.venv`
directory. Install packages and run the server using the same
environment.

### Step 4 --- Check the model file

Confirm that this file exists:

``` text
backend/models/diabetic_retinopathy_efficientnet.keras
```

The filename and path must match the path configured in
`backend/app/model.py`.

### Step 5 --- Start the backend

From the `backend` directory, run:

``` powershell
python -m uvicorn app.main:app --reload
```

The API should be available at:

-   API root: http://127.0.0.1:8000/
-   Health check: http://127.0.0.1:8000/health
-   Interactive API documentation: http://127.0.0.1:8000/docs

Keep this terminal open while using the application.

## 6. Frontend setup and execution

Open a **second** PowerShell terminal. Move into the frontend directory:

``` powershell
cd path\to\diabetic-retinopathy-app\frontend
```

Install the JavaScript dependencies:

``` powershell
npm install
```

Start the React development server:

``` powershell
npm run dev
```

Vite will print a local URL, commonly:

http://localhost:5173/

Open the URL printed in your terminal in your browser.

Keep the frontend terminal open as well.

## 7. Using the application

1.  Start the backend and frontend using the instructions above.
2.  Open the frontend URL in your browser.
3.  Select a retinal fundus image in JPG or PNG format.
4.  Check the image preview and selected filename.
5.  Click **Analyze Image**.
6.  Wait while the backend runs the image through the EfficientNetB0
    model.
7.  View the predicted DR class, confidence score, and class
    probabilities in the results panel.
8.  Select another image to run another prediction.

The current interface is designed to accept JPG and PNG images up to 10
MB. The backend must enforce its own file validation and size limit;
frontend checks alone are not sufficient.

## 8. API endpoint

### `POST /predict`

Uploads an image to the model for classification.

The frontend sends the image as `multipart/form-data` using the field
name:

``` text
file
```

A successful response has this general structure:

``` json
{
  "class_id": 2,
  "diagnosis": "Moderate",
  "confidence": 0.87,
  "probabilities": {
    "No DR": 0.02,
    "Mild": 0.04,
    "Moderate": 0.87,
    "Severe": 0.05,
    "Proliferative DR": 0.02
  }
}
```

These numbers are illustrative only, not a real prediction.

Other endpoints:

  Method   Endpoint     Purpose
  -------- ------------ --------------------------------------------
  GET      `/`          Confirms that the API is running
  GET      `/health`    Basic health check
  POST     `/predict`   Receives an image and returns a prediction

You can test the API independently of React through the interactive
documentation at http://127.0.0.1:8000/docs.

## 9. Important model preprocessing note

The inference preprocessing must match the preprocessing used when
training the model. The model in this project expects an input image
size of **244 × 244 × 3**, based on the model configuration previously
inspected.

Before relying on predictions, verify the training notebook and
confirm: - Whether images were resized to 244 × 244. - Whether pixel
values were supplied in the 0--255 range or normalized beforehand. -
Whether any model-specific preprocessing was applied outside the model.

Do not add `/255.0` normalization or another preprocessing step without
checking the training pipeline. Keras EfficientNet models can include
preprocessing internally, and applying an extra transformation may make
inference inconsistent with training.

## 10. Troubleshooting

### `ModuleNotFoundError: No module named 'PIL'`

Pillow is the Python package that provides the `PIL` module. Install it
in the same environment used to run the backend:

``` powershell
uv pip install pillow
python -c "from PIL import Image; print('Pillow works!')"
```

If the import still fails, check which Python is running:

``` powershell
python -c "import sys; print(sys.executable)"
where.exe python
```

Activate the backend `.venv` and run the backend with:

``` powershell
python -m uvicorn app.main:app --reload
```

### `ModuleNotFoundError` for FastAPI, TensorFlow, or another package

Activate the backend virtual environment and install the missing
dependency there:

``` powershell
uv pip install fastapi "uvicorn[standard]" tensorflow pillow numpy python-multipart
```

### Frontend cannot connect to the backend

Check that: - The backend is running at `http://127.0.0.1:8000`. - The
frontend sends requests to `http://127.0.0.1:8000/predict`. - FastAPI
CORS allows the exact frontend origin, commonly
`http://localhost:5173`. - The frontend sends the uploaded image under
the field name `file`.

If Vite uses a different port, update the allowed CORS origin in
`backend/app/main.py`.

### Model file not found

Check that the `.keras` file is in `backend/models/` and that the path
in `backend/app/model.py` matches its name exactly.

### Prediction fails or returns an unexpected result

-   Check the backend terminal for the full error.
-   Test `/predict` through `/docs` to isolate backend problems from
    frontend problems.
-   Confirm that the uploaded file is a valid retinal image.
-   Verify that inference resizing and pixel preprocessing match the
    training notebook.

## 11. Current project limitations and future improvements

This is a machine-learning prototype, not a clinically validated
diagnostic system. Possible future improvements include:

-   Add drag-and-drop image upload.
-   Add prediction history.
-   Show a clearer preview and image quality checks.
-   Add automated tests for the API and preprocessing pipeline.
-   Store prediction records securely if a database is introduced.
-   Add authentication and user roles if the application becomes
    multi-user.
-   Evaluate the model on an independent dataset and report per-class
    precision, recall, F1-score, and confusion matrix.
-   Improve validation for non-retinal images and low-quality
    photographs.
-   Deploy the frontend and backend with secure configuration and HTTPS.

## 12. Quick start summary

Use **two terminals**.

**Terminal 1 --- Backend**

``` powershell
cd path\to\diabetic-retinopathy-app\backend
.\.venv\Scripts\Activate.ps1
python -m uvicorn app.main:app --reload
```

**Terminal 2 --- Frontend**

``` powershell
cd path\to\diabetic-retinopathy-app\frontend
npm run dev
```

Open the frontend URL printed by Vite, commonly http://localhost:5173/.

------------------------------------------------------------------------

**Project:** RetinaAI --- Diabetic Retinopathy Detection\
**Model:** EfficientNetB0\
**Backend:** FastAPI + TensorFlow/Keras\
**Frontend:** React + Vite

------------------------------------------------------------------------

## 13. Acknowledgements

I would like to express my sincere gratitude to **[Carlo
Lepelaars](https://www.kaggle.com/carlolepelaars)** for sharing the
Kaggle notebook [EfficientNetB5 with Keras (APTOS
2019)](https://www.kaggle.com/code/carlolepelaars/efficientnetb5-with-keras-aptos-2019).

This notebook was an important learning resource during my exploration
of deep learning for diabetic retinopathy classification. The concepts
and techniques demonstrated in the notebook helped me understand how
EfficientNet-based models can be applied to retinal image classification
and informed my own learning and implementation process.

My project uses **EfficientNetB0**, together with TensorFlow/Keras,
FastAPI, and React. The referenced notebook uses **EfficientNetB5**; it
is acknowledged here as a learning reference, not as a claim that the
same model or code was used unchanged.

**Original notebook:** [EfficientNetB5 with Keras (APTOS
2019)](https://www.kaggle.com/code/carlolepelaars/efficientnetb5-with-keras-aptos-2019)

**Author:** [Carlo Lepelaars](https://www.kaggle.com/carlolepelaars)

**License:** Please refer to the original notebook's Kaggle license
information. If code or other material from the notebook is reused or
adapted, retain the required copyright and license notices and comply
with its license terms. This acknowledgement does not replace those
requirements.

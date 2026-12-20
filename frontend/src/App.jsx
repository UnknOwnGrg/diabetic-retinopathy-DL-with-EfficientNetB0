
import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setError("Please upload a JPG or PNG image.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Image must be smaller than 10 MB.");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
    setError("");
  };

  const handlePrediction = async () => {
    if (!image) {
      setError("Please select an image first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    const formData = new FormData();
    formData.append("file", image);

    try {
      const response = await fetch(`${API_URL}/predict`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Prediction failed.");
      }

      setResult(data);

    } catch (err) {
      setError(err.message || "Unable to connect to API.");
    } finally {
      setLoading(false);
    }
  };

  const resetImage = () => {
    setImage(null);
    setPreview(null);
    setResult(null);
    setError("");
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="brand">
          <span className="brand-icon">R</span>
          RetinaAI
        </div>
        <span className="nav-status">● AI Model System</span>
      </nav>

      <main className="main-container">

        <section className="page-heading">
          <span className="eyebrow">AI-POWERED IMAGE ANALYSIS</span>
          <h1>Diabetic Retinopathy Detection</h1>
          <p>
            Upload a retinal fundus image and explore
            your EfficientNetB0 model's prediction.
          </p>
        </section>

        <section className="workspace">

          {/* LEFT: IMAGE UPLOAD */}

          <div className="panel upload-panel">
            <div className="panel-heading">
              <div>
                <span className="step">01 / UPLOAD</span>
                <h2>Retinal Image</h2>
              </div>
              <span className="panel-icon">↥</span>
            </div>

            <label className="upload-area">
              {preview ? (
                <img
                  src={preview}
                  alt="Uploaded retinal fundus"
                  className="preview-image"
                />
              ) : (
                <div className="upload-placeholder">
                  <div className="upload-icon">↑</div>
                  <h3>Upload your image</h3>
                  <p>Click to browse your device</p>
                  <span>PNG or JPG · Maximum 10 MB</span>
                </div>
              )}

              <input
                type="file"
                accept="image/png,image/jpeg"
                onChange={handleImageChange}
                hidden
              />
            </label>

            {image && (
              <div className="file-info">
                <span>📄 {image.name}</span>
                <button onClick={resetImage} className="remove-btn">
                  Remove
                </button>
              </div>
            )}

            <button
              className="predict-btn"
              onClick={handlePrediction}
              disabled={!image || loading}
            >
              {loading ? "Analyzing image..." : "Analyze Image →"}
            </button>

            {error && <p className="error-message">{error}</p>}

            <div className="upload-note">
              <span>ⓘ</span>
              Upload a clear retinal fundus photograph
              for model analysis.
            </div>
          </div>

          {/* RIGHT: PREDICTION RESULT */}

          <div className="panel result-panel">
            <div className="panel-heading">
              <div>
                <span className="step">02 / ANALYSIS</span>
                <h2>Prediction Results</h2>
              </div>
              <span className="panel-icon">✦</span>
            </div>

            {!result && !loading && (
              <div className="empty-result">
                <div className="result-placeholder-icon">◉</div>
                <h3>Waiting for analysis</h3>
                <p>
                  Your model prediction will appear
                  here after you upload an image.
                </p>
              </div>
            )}

            {loading && (
              <div className="empty-result">
                <div className="loader"></div>
                <h3>Analyzing retinal image</h3>
                <p>Running your EfficientNetB0 model...</p>
              </div>
            )}

            {result && (
              <div className="prediction-content">
                <span className="result-label">
                  PREDICTED CLASS
                </span>

                <h2 className="diagnosis">
                  {result.diagnosis}
                </h2>

                <div className="confidence-box">
                  <div>
                    <span>Model confidence</span>
                    <strong>
                      {(result.confidence * 100).toFixed(2)}%
                    </strong>
                  </div>
                  <div className="confidence-track">
                    <div
                      className="confidence-fill"
                      style={{
                        width: `${result.confidence * 100}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="probability-section">
                  <h3>Class probabilities</h3>

                  {Object.entries(result.probabilities).map(
                    ([name, probability]) => (
                      <div className="probability-row" key={name}>
                        <div className="probability-info">
                          <span>{name}</span>
                          <strong>
                            {(probability * 100).toFixed(2)}%
                          </strong>
                        </div>

                        <div className="probability-track">
                          <div
                            className="probability-fill"
                            style={{
                              width: `${probability * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    )
                  )}
                </div>

                <div className="medical-disclaimer">
                  <strong>Important medical notice</strong>
                  <p>
                    This is an experimental AI model prediction,
                    not a medical diagnosis. Consult a qualified
                    eye-care professional for clinical evaluation.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        <footer>
          Built with React, FastAPI and TensorFlow ·
          EfficientNetB0
        </footer>
      </main>
    </div>
  );
}

export default App;

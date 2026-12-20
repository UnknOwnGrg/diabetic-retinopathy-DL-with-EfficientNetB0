
from pathlib import Path
import tensorflow as tf

BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_PATH = BASE_DIR / "models" / "diabetic_retinopathy_efficientnet.keras"

model = tf.keras.models.load_model(
    MODEL_PATH,
    compile=False
)

CLASS_NAMES = [
    "No DR",
    "Mild",
    "Moderate",
    "Severe",
    "Proliferative DR"
]


def get_prediction(image):
    """
    Receives a PIL image and returns
    the predicted diabetic retinopathy class.
    """

    image = image.convert("RGB")
    image = image.resize((244, 244))

    image_array = tf.keras.utils.img_to_array(image)

    # Add batch dimension:
    # (244, 244, 3) -> (1, 244, 244, 3)
    image_array = tf.expand_dims(image_array, axis=0)

    predictions = model.predict(image_array, verbose=0)

    predicted_index = int(tf.argmax(predictions[0]))

    confidence = float(predictions[0][predicted_index])

    return {
        "class_id": predicted_index,
        "diagnosis": CLASS_NAMES[predicted_index],
        "confidence": confidence,
        "probabilities": {
            CLASS_NAMES[i]: float(predictions[0][i])
            for i in range(len(CLASS_NAMES))
        }
    }

import numpy as np
from deepface import DeepFace
import cv2
import tempfile

DeepFace.build_model("Facenet512")

def normalize(vec: np.ndarray) -> np.ndarray:
    norm = np.linalg.norm(vec)
    return vec / norm if norm != 0 else vec

def cosine_similarity(a: np.ndarray, b: np.ndarray) -> float:
    return float(np.dot(a, b))

def decode_image_to_file(data: bytes) -> str:
    tmp = tempfile.NamedTemporaryFile(suffix=".jpeg", delete=False)
    tmp.write(data)
    tmp.close()
    return tmp.name

def get_embeddings(img_path: str) -> list:
    try:
        faces = DeepFace.represent(
            img_path=img_path,
            model_name="Facenet512",
            detector_backend="retinaface",
            enforce_detection=True
        )

        results = []
        for f in faces:
            results.append({
                "embedding": f["embedding"],
                "bbox": f.get("facial_area", None)
            })

        return results

    except Exception as e:
        raise ValueError(f"Unexpected error occured")
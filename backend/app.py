import cv2
import mediapipe as mp
import numpy as np
from flask import Flask, request, jsonify 
from flask_cors import CORS

app = Flask(__name__) 
CORS(app, resources={r"/*": {"origins": "*"}})

mp_pose = mp.solutions.pose
pose = mp_pose.Pose(static_image_mode=True, min_detection_confidence=0.5)

def process_image(image_bytes):
    try:
        nparr = np.frombuffer(image_bytes, np.uint8)
        image = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        if image is None: return None, "Error: Gambar rusak."

        image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        results = pose.process(image_rgb)

        if results.pose_landmarks:
            h, w, c = image.shape
            landmarks = results.pose_landmarks.landmark

            left_shoulder_x = landmarks[mp_pose.PoseLandmark.LEFT_SHOULDER.value].x * w
            right_shoulder_x = landmarks[mp_pose.PoseLandmark.RIGHT_SHOULDER.value].x * w
            left_hip_x = landmarks[mp_pose.PoseLandmark.LEFT_HIP.value].x * w
            right_hip_x = landmarks[mp_pose.PoseLandmark.RIGHT_HIP.value].x * w

            
            lebar_bahu = abs(left_shoulder_x - right_shoulder_x)
            lebar_pinggul_asli = abs(left_hip_x - right_hip_x)
            
            if lebar_pinggul_asli == 0: lebar_pinggul_asli = 1

            HIP_MULTIPLIER = 1.45
            
            lebar_pinggul_visual = lebar_pinggul_asli * HIP_MULTIPLIER

          
            rasio = lebar_bahu / lebar_pinggul_visual

            print("\n" + "="*30)
            print(f"DEBUG: Bahu (Pixel)        = {lebar_bahu:.0f}")
            print(f"DEBUG: Pinggul Tulang      = {lebar_pinggul_asli:.0f}")
            print(f"DEBUG: Pinggul Visual(x1.45)= {lebar_pinggul_visual:.0f}")
            print(f"DEBUG: RASIO AKHIR         = {rasio:.2f}")

            if rasio > 1.25:
                tipe_tubuh = "Segitiga Terbalik (Inverted Triangle)"
                rekomendasi = "Fokus volume di bawah untuk menyeimbangkan bahu."
            elif rasio < 1.05:
                tipe_tubuh = "Segitiga (Pear)"
                rekomendasi = "Tonjolkan bagian atas tubuh (atasan berwarna cerah)."
            else:
                tipe_tubuh = "Persegi Panjang (Rectangle)"
                rekomendasi = "Ciptakan ilusi lekuk pinggang (belt, crop top)."

            print(f"DEBUG: KEPUTUSAN -> {tipe_tubuh}")
            print("="*30 + "\n")

            return {
                "success": True,
                "body_type": tipe_tubuh,
                "recommendation": rekomendasi,
                "metrics": {
                    "shoulder_width": int(lebar_bahu),
                    "hip_width": int(lebar_pinggul_visual), 
                    "ratio": round(rasio, 2)
                }
            }, None

        else:
            return None, "Pose tidak terdeteksi."

    except Exception as e:
        print(f"Error: {e}")
        return None, str(e)

@app.route("/predict", methods=["POST"])
def predict_body_type():
    if 'file' not in request.files: return jsonify({"success": False}), 400
    file = request.files['file']
    if file:
        image_bytes = file.read()
        res, err = process_image(image_bytes)
        if err: return jsonify({"success": False, "error": err}), 400
        return jsonify(res)
    return jsonify({"success": False}), 400

if __name__ == "__main__":
    app.run(debug=True, port=5001)
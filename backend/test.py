import mediapipe as mp
from mediapipe.tasks import python
from mediapipe.tasks.python import vision
import cv2
import numpy as np

mp_pose = mp.solutions.pose
pose = mp_pose.Pose(static_image_mode=True, min_detection_confidence=0.3)
mp_drawing = mp.solutions.drawing_utils

TUBUH_HOURGLASS = "tubuh-hourglass.jpg"

image = cv2.imread(TUBUH_HOURGLASS)
if image is None:
    print(f"Error: Tidak bisa membaca gambar '{TUBUH_HOURGLASS}'")
    exit()

image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

results = pose.process(image_rgb)

if results.pose_landmarks:
    print("Pose terdeteksi!")

    h, w, c = image.shape

    landmarks = results.pose_landmarks.landmark

    LEFT_SHOULDER = landmarks[mp_pose.PoseLandmark.LEFT_SHOULDER.value]
    RIGHT_SHOULDER = landmarks[mp_pose.PoseLandmark.RIGHT_SHOULDER.value]
    LEFT_HIP = landmarks[mp_pose.PoseLandmark.LEFT_HIP.value]
    RIGHT_HIP = landmarks[mp_pose.PoseLandmark.RIGHT_HIP.value]

    int()

    left_shoulder_xy = (int(LEFT_SHOULDER.x * w), int(LEFT_SHOULDER.y * h))
    right_shoulder_xy = (int(RIGHT_SHOULDER.x * w), int(RIGHT_SHOULDER.y * h))

    left_hip_xy = (int(LEFT_HIP.x * w), int(LEFT_HIP.y * h))
    right_hip_xy = (int(RIGHT_HIP.x * w), int(RIGHT_HIP.y * h))

    lebar_bahu = abs(left_shoulder_xy[0] - right_shoulder_xy[0])
    lebar_pinggul = abs(left_hip_xy[0] - right_hip_xy[0])

    

    print("\n-- KOORDINAT PIKSEL (X, Y) ---")
    print(f"Lebar Bahu:{lebar_bahu}")
    print(f"Lebar Pinggul(Tulang Panggul):{lebar_pinggul}")
    print("---------------------------------\n")

    tipe_tubuh = "tidak terdefinisi"
    rekomendasi = "tidak ada rekomendasi"

    rasio_bahu_panggul = lebar_bahu / (lebar_pinggul + 0.001)

    batas_atas = 1.5 #bahu > 15% lebih lebar dari pinggul
    batas_bawah = 0.85 #pinggul > 15% lebih lebar dari bahu

    if rasio_bahu_panggul > batas_atas:
        tipe_tubuh = "Segitiga Terbalik (Inverted Triangle)"
        rekomendasi = "Fokus Pada Bawahan (Rok A-Line, celana wide-leg untuk menyeimbangkan bahu lebar Anda. Hindari atasan dengan padding bahu.)"
    elif rasio_bahu_panggul < batas_bawah:
        tipe_tubuh = "Segitiga (Pear)"
        rekomendasi = " Tonjolkan bagian atas tubuh (atasan berwarna cerah, V-neck). Gunakan bawahan berwarna gelap dan pas di badan."
    else:
        tipe_tubuh = "Persegi Panjang"
        rekomendasi = "Ciptakan ilusi lekuk tubuh. Gunakan ikat pinggang, atasan peplum, atau pakaian yang bervolume di bahu dan pinggul."
    
    
    print("\n-- Hasil Klasifikasi  ---")
    print(f"Tipe Tubuh:{tipe_tubuh}")
    print(f"Rekomendasi Singkat:{rekomendasi}")
    print("---------------------------------")
    print(f"\nCATATAN: Klasifikasi ini berdasarkan rasio bahu ({lebar_bahu}px) vs Tulang Panggul ({lebar_pinggul}px).")
    print("Model ini mungkin salah mengklasifikasikan 'Hourglass' sebagai 'Rectangle' atau 'Inverted Triangle' karena keterbatasan data.\n")

    annotated_image = image.copy()

    mp_drawing.draw_landmarks(
        annotated_image,
        results.pose_landmarks,
        mp_pose.POSE_CONNECTIONS,
        landmark_drawing_spec=mp_drawing.DrawingSpec(color=(245,117,66), thickness=2, circle_radius=2),
        connection_drawing_spec=mp_drawing.DrawingSpec(color=(245,66,230), thickness=2, circle_radius=2)
    )

    print("Menampilkan gambar hasil deteksi. Tekan tombol apa saja untuk keluar.")
    cv2.namedWindow('Hasil Deteksi Pose - MediaPipe', cv2.WINDOW_NORMAL)

    MAX_HEIGHT= 800

    h_img, w_img = annotated_image.shape[:2]

    if h_img> MAX_HEIGHT:
        ratio = MAX_HEIGHT / float(h)
        new_width = int(w * ratio)
        annotated_image = cv2.resize(annotated_image, (new_width, MAX_HEIGHT))


    cv2.imshow('Hasil Deteksi Pose - MediaPipe', annotated_image)

    cv2.waitKey(0)

else:
    print("Maaf, tidak ada pose yang terdeteksi di gambar ini.")

cv2.destroyAllWindows()
pose.close()

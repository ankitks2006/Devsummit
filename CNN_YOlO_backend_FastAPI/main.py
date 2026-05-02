# from fastapi import FastAPI, UploadFile, File
# from fastapi.responses import JSONResponse, FileResponse
# from ultralytics import YOLO
# import shutil
# import os
# import uuid

# app = FastAPI(title="Garbage Classification YOLOv8 API")

# # Load trained model
# model = YOLO("best.pt")

# UPLOAD_DIR = "uploads"
# RESULT_DIR = "results"

# os.makedirs(UPLOAD_DIR, exist_ok=True)
# os.makedirs(RESULT_DIR, exist_ok=True)


# @app.get("/")
# def home():
#     return {
#         "message": "Garbage Classification YOLOv8 API is running"
#     }


# @app.post("/predict")
# async def predict(file: UploadFile = File(...)):
#     try:
#         # unique file name
#         file_id = str(uuid.uuid4())
#         input_path = f"{UPLOAD_DIR}/{file_id}_{file.filename}"

#         # save uploaded image
#         with open(input_path, "wb") as buffer:
#             shutil.copyfileobj(file.file, buffer)

#         # run prediction
#         results = model.predict(
#             source=input_path,
#             conf=0.25,
#             save=True,
#             project=RESULT_DIR,
#             name=file_id
#         )

#         detections = []

#         for box in results[0].boxes:
#             cls_id = int(box.cls[0])
#             confidence = float(box.conf[0])
#             class_name = model.names[cls_id]

#             detections.append({
#                 "class": class_name,
#                 "confidence": round(confidence, 2)
#             })

#         # output image path
#         result_image_path = f"{RESULT_DIR}/{file_id}/{os.path.basename(input_path)}"

#         return {
#             "status": "success",
#             "detections": detections,
#             "result_image": result_image_path
#         }

#     except Exception as e:
#         return JSONResponse(
#             status_code=500,
#             content={"error": str(e)}
#         )


# @app.get("/result-image/{folder}/{filename}")
# def get_result_image(folder: str, filename: str):
#     image_path = f"{RESULT_DIR}/{folder}/{filename}"

#     if os.path.exists(image_path):
#         return FileResponse(image_path)

#     return {"error": "Image not found"}



import cv2
from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from ultralytics import YOLO

app = FastAPI()
model = YOLO("best.pt")

def generate_frames():
    cap = cv2.VideoCapture(0)

    while True:
        success, frame = cap.read()
        if not success:
            break

        results = model(frame)
        annotated_frame = results[0].plot()

        _, buffer = cv2.imencode('.jpg', annotated_frame)
        frame_bytes = buffer.tobytes()

        yield (b'--frame\r\n'
               b'Content-Type: image/jpeg\r\n\r\n' + frame_bytes + b'\r\n')

@app.get("/live")
def live_detection():
    return StreamingResponse(generate_frames(),
        media_type='multipart/x-mixed-replace; boundary=frame')
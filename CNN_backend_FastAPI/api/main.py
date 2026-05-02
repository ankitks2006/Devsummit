from fastapi import FastAPI, UploadFile, File
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from model.predict import predict_image

app = FastAPI()
app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get("/")
def home():
    return FileResponse("static/index.html")

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    result = predict_image(file.file)

    if result["confidence"] > 90:
        result["advice"] = "High confidence prediction. Follow disposal instructions."
    else:
        result["advice"] = "Low confidence. Verify manually before disposal."

    return result






# import torch
# import torch.nn as nn
# from torchvision import transforms
# from torchvision.models import efficientnet_v2_s
# from PIL import Image

# device = "cpu"

# # Paste your class names here from your train dataset
# class_names = [
#     "Acne and Rosacea Photos",
#     "Actinic Keratosis Basal Cell Carcinoma and other Malignant Lesions",
#     "Atopic Dermatitis Photos",
#     "Bullous Disease Photos",
#     "Cellulitis Impetigo and other Bacterial Infections",
#     "Eczema Photos",
#     "Exanthems and Drug Eruptions",
#     "Hair Loss Photos Alopecia and other Hair Diseases",
#     "Herpes HPV and other STDs Photos",
#     "Light Diseases and Disorders of Pigmentation",
#     "Lupus and other Connective Tissue diseases",
#     "Melanoma Skin Cancer Nevi and Moles",
#     "Nail Fungus and other Nail Disease",
#     "Poison Ivy Photos and other Contact Dermatitis",
#     "Psoriasis pictures Lichen Planus and related diseases",
#     "Scabies Lyme Disease and other Infestations and Bites",
#     "Seborrheic Keratoses and other Benign Tumors",
#     "Systemic Disease",
#     "Tinea Ringworm Candidiasis and other Fungal Infections",
#     "Urticaria Hives",
#     "Vascular Tumors",
#     "Vasculitis Photos",
#     "Warts Molluscum and other Viral Infections"
# ]

# # Simple remedies dict (example, expand as needed)
# remedies = {c:"Consult a dermatologist if serious, maintain hygiene, follow treatment plan." for c in class_names}

# # Load model
# model = efficientnet_v2_s(weights=None)
# model.classifier[1] = nn.Linear(model.classifier[1].in_features, len(class_names))
# model.load_state_dict(torch.load("model/model24.pth",map_location=device))
# model.eval()

# transform = transforms.Compose([
#     transforms.Resize((224,224)),
#     transforms.ToTensor()
# ])

# def predict_image(image_file):
#     image = Image.open(image_file).convert("RGB")
#     image = transform(image).unsqueeze(0)

#     with torch.no_grad():
#         output = model(image)
#         probs = torch.softmax(output,dim=1)
#         conf,pred = torch.max(probs,1)

#     if conf.item() < 0.6:
#         return {"disease":"Normal / Uncertain",
#                 "confidence":round(conf.item()*100,2),
#                 "remedy":"No disease detected. Maintain healthy skin."}
    
#     disease = class_names[pred.item()]
#     return {"disease":disease,
#             "confidence":round(conf.item()*100,2),
#             "remedy":remedies[disease]}



import torch
import torch.nn as nn
from torchvision import transforms
from torchvision.models import efficientnet_v2_s
from PIL import Image

device = "cpu"

class_names = [
    "battery",
    "biological",
    "brown-glass",
    "cardboard",
    "clothes",
    "green-glass",
    "metal",
    "paper",
    "plastic",
    "shoes",
    "trash",
    "white-glass"
]

remedies = {
    "battery": "Do not throw in regular trash. Dispose at e-waste center.",
    "biological": "Compost or wet waste bin.",
    "brown-glass": "Recycle in brown glass bin.",
    "cardboard": "Flatten and recycle.",
    "clothes": "Donate or textile recycling.",
    "green-glass": "Recycle in green glass bin.",
    "metal": "Send to scrap recycling.",
    "paper": "Recycle paper waste (keep dry).",
    "plastic": "Clean and recycle plastic waste.",
    "shoes": "Donate or recycle via textile waste system.",
    "trash": "Dispose as general waste.",
    "white-glass": "Recycle in white glass bin."
}

# Load model
model = efficientnet_v2_s(weights=None)
model.classifier[1] = nn.Linear(model.classifier[1].in_features, len(class_names))

model.load_state_dict(torch.load("model/Ankitdevsummit.pth", map_location=device))
model.eval()

transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor()
])

def predict_image(image_file):
    image = Image.open(image_file).convert("RGB")
    image = transform(image).unsqueeze(0)

    with torch.no_grad():
        output = model(image)
        probs = torch.softmax(output, dim=1)
        conf, pred = torch.max(probs, 1)

    if conf.item() < 0.6:
        return {
            "category": "Uncertain",
            "confidence": round(conf.item() * 100, 2),
            "remedy": "Cannot classify clearly. Try a clearer image."
        }

    category = class_names[pred.item()]

    return {
        "category": category,
        "confidence": round(conf.item() * 100, 2),
        "remedy": remedies[category]
    }
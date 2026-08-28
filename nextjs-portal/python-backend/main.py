"""
App 1 Backend - Property Value Estimator Proxy
FastAPI service that validates form data and proxies to the ML model.
"""

import os
import httpx
from typing import List, Union
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

ML_API_URL = os.getenv("ML_API_URL", "http://ml-model:8000")

app = FastAPI(title="Property Estimator Backend", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class HouseFeatures(BaseModel):
    square_footage: float = Field(..., gt=0)
    bedrooms: int = Field(..., ge=0, le=20)
    bathrooms: float = Field(..., ge=0, le=20)
    year_built: int = Field(..., ge=1800, le=2100)
    lot_size: float = Field(..., gt=0)
    distance_to_city_center: float = Field(..., ge=0)
    school_rating: float = Field(..., ge=0, le=10)


class PredictionRequest(BaseModel):
    data: Union[HouseFeatures, List[HouseFeatures]]


@app.post("/predict")
async def predict(request: PredictionRequest):
    async with httpx.AsyncClient() as client:
        try:
            response = await client.post(
                f"{ML_API_URL}/predict",
                json=request.dict(),
                timeout=30.0
            )
            response.raise_for_status()
            return response.json()
        except httpx.HTTPError as e:
            raise HTTPException(status_code=502, detail=f"ML model error: {str(e)}")


@app.get("/model-info")
async def model_info():
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(f"{ML_API_URL}/model-info", timeout=10.0)
            response.raise_for_status()
            return response.json()
        except httpx.HTTPError as e:
            raise HTTPException(status_code=502, detail=f"ML model error: {str(e)}")


@app.get("/health")
async def health():
    return {"status": "healthy", "service": "estimator-backend"}

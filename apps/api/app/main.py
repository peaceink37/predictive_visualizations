from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import settings
from .routes import visualizations  # Import your new file

app = FastAPI(title="Predictive Visualizations API", version="0.1.0")

app.add_middleware(
     CORSMiddleware,
     allow_origins=settings.cors_origins_list,
     allow_credentials=True,
     allow_methods=["*"],
     allow_headers=["*"],
   )

# Attach the routes to the app
app.include_router(visualizations.router)


@app.get("/health")
async def health():
     return {"ok": True, "env": settings.env}


@app.get("/v1/ping")
async def ping():
     return {"pong": True}

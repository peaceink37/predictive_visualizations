from fastapi import APIRouter

router = APIRouter(prefix="/v1/visualizations", tags=["Visualizations"])


@router.get("/")
async def get_visualizations():
  return {"visualizations": []}

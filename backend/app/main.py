from fastapi import FastAPI
from app.api.rewrite import router as rewrite_router
from fastapi.middleware.cors import CORSMiddleware
from app.services.background_scheduler import start_scheduler
from app.api.platform_optimizer import (
    router as platform_optimizer_router
)
from app.api.content_variations import (
    router as content_variations_router,
)
from app.api.content_quality import (
    router as content_quality_router,
)
from app.api.content_insights import (
    router as content_insights_router
)
from app.api import (
    drafts_router,
    auth_router,
    publish_router,
    schedule_router,
    scheduler_router,
)
from app.api.dashboard import (
    router as dashboard_router,
)
from app.api.analyze import router as analyze_router
from app.database import Base, engine
from app.models import (
    User,
    Draft,
    Publication,
    Schedule,
)
from app.api.social_accounts import (
    router as social_accounts_router,
)

app = FastAPI(
    title="Social Media Agent API",
    version="1.0.0",
    

)

# Create database tables
Base.metadata.create_all(bind=engine)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API routes
app.include_router(analyze_router, prefix="/api", tags=["Analyze"])
app.include_router(drafts_router)
app.include_router(auth_router)
app.include_router(publish_router)
app.include_router(schedule_router)
app.include_router(scheduler_router)
app.include_router(social_accounts_router)
app.include_router(rewrite_router)
app.include_router(platform_optimizer_router)
app.include_router(content_insights_router)
app.include_router(content_quality_router)
app.include_router(
    dashboard_router
)
app.include_router(
    content_variations_router
)

@app.get("/")
def home():
    return {
        "message": "Welcome to Social Media Agent 🚀"
    }


@app.get("/api/health")
def health():
    return {
        "status": "running",
        "message": "Backend Connected Successfully!"
    }

@app.on_event("startup")
def startup_event():
    start_scheduler()
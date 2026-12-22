
import os
import logging
import tempfile

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from starlette.background import BackgroundTask
from pydantic import BaseModel, Field

from ai_generator import generate_presentation_content
from ppt_generator import create_presentation


logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="AI PowerPoint Generator")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



class PresentationRequest(BaseModel):
    topic: str = Field(min_length=3, max_length=200)
    slide_count: int = Field(default=8, ge=3, le=15)
    audience: str = Field(
        default="General audience",
        min_length=2,
        max_length=100
    )
    theme: str = Field(
        default="corporate",
        pattern="^(corporate|minimal|dark|elegant)$"
    )



def cleanup_file(file_path: str):
    try:
        if os.path.exists(file_path):
            os.remove(file_path)
            logger.info("Temporary file deleted: %s", file_path)
    except OSError:
        logger.exception("Could not delete temporary file")


@app.get("/")
def home():
    return {
        "success": True,
        "message": "AI PowerPoint Generator API is running!"
    }


@app.get("/api/health")
def health_check():
    return {"status": "healthy"}


@app.post("/api/generate")
def generate_ppt(request: PresentationRequest):

    temp_path = None

    try:
        logger.info("Generating presentation for: %s", request.topic)

        content = generate_presentation_content(
            topic=request.topic,
            slide_count=request.slide_count,
            audience=request.audience
        )

        temp_file = tempfile.NamedTemporaryFile(
            suffix=".pptx",
            delete=False
        )
        temp_path = temp_file.name
        temp_file.close()

        create_presentation(
            data=content,
            output_path=temp_path,
            theme_name=request.theme
        )

        if not os.path.exists(temp_path):
            raise RuntimeError("PowerPoint file was not created")

        if os.path.getsize(temp_path) == 0:
            raise RuntimeError("Generated PowerPoint file is empty")

        return FileResponse(
            path=temp_path,
            filename="AI_Generated_Presentation.pptx",
            media_type=(
                "application/vnd.openxmlformats-officedocument."
                "presentationml.presentation"
            ),
            background=BackgroundTask(cleanup_file, temp_path)
        )

    except HTTPException:
        raise

    except ValueError as error:
        logger.warning("Invalid generation request: %s", error)
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception:
        logger.exception("Presentation generation failed")

        raise HTTPException(
            status_code=500,
            detail="Presentation generation failed. Please try again."
        )

    finally:
        
        pass

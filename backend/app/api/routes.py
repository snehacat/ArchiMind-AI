from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from app.models.schemas import BlueprintRequest, BlueprintResponse, HealthResponse, FeedbackRequest
from app.services.watson_service import watson_service
import logging
import json
import asyncio
from datetime import datetime

logger = logging.getLogger(__name__)

router = APIRouter()

# Global status tracker
generation_status = {
    "status": "idle",
    "progress": 0,
    "message": ""
}

# Feedback storage (in production, use a database)
feedback_data = []

@router.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint"""
    return HealthResponse(status="healthy", service="ArchiMind AI")

@router.get("/generation-status")
async def get_generation_status():
    """Get current generation status"""
    return generation_status

@router.post("/generate-blueprint", response_model=BlueprintResponse)
async def generate_blueprint(request: BlueprintRequest):
    """Generate software blueprint from idea using IBM watsonx.ai"""
    global generation_status
    
    try:
        logger.info(f"Received blueprint request for: '{request.idea}'")
        
        if not request.idea or len(request.idea.strip()) < 5:
            logger.warning(f"Idea too short: '{request.idea}'")
            raise HTTPException(
                status_code=400, 
                detail="Idea must be at least 5 characters long"
            )
        
        # Update status
        generation_status = {"status": "processing", "progress": 1, "message": "Analyzing project idea"}
        await asyncio.sleep(0.1)
        
        generation_status = {"status": "processing", "progress": 2, "message": "Processing requirements"}
        await asyncio.sleep(0.1)
        
        generation_status = {"status": "processing", "progress": 3, "message": "Designing architecture"}
        
        # Generate blueprint
        blueprint = watson_service.generate_blueprint(request.idea)
        
        generation_status = {"status": "processing", "progress": 4, "message": "Generating tech stack"}
        await asyncio.sleep(0.1)
        
        generation_status = {"status": "processing", "progress": 5, "message": "Creating database schema"}
        await asyncio.sleep(0.1)
        
        generation_status = {"status": "processing", "progress": 6, "message": "Finalizing blueprint"}
        await asyncio.sleep(0.1)
        
        generation_status = {"status": "complete", "progress": 6, "message": "Complete"}
        
        logger.info("Successfully generated blueprint")
        return BlueprintResponse(success=True, blueprint=blueprint)
        
    except HTTPException:
        generation_status = {"status": "error", "progress": 0, "message": "Validation error"}
        raise
    except ValueError as e:
        logger.error(f"Validation error: {str(e)}")
        generation_status = {"status": "error", "progress": 0, "message": str(e)}
        return BlueprintResponse(
            success=False,
            error=str(e)
        )
    except Exception as e:
        logger.error(f"Error generating blueprint: {str(e)}", exc_info=True)
        generation_status = {"status": "error", "progress": 0, "message": str(e)}
        return BlueprintResponse(
            success=False,
            error=f"Failed to generate blueprint: {str(e)}"
        )
    finally:
        # Reset status after a delay
        await asyncio.sleep(2)
        generation_status = {"status": "idle", "progress": 0, "message": ""}

@router.post("/feedback")
async def submit_feedback(feedback: FeedbackRequest):
    """Collect user feedback for blueprint enhancement"""
    try:
        logger.info(f"Received feedback: {feedback.enhancement_type}")
        
        # Store feedback (in production, save to database)
        feedback_entry = {
            "timestamp": datetime.now().isoformat(),
            "original_idea": feedback.original_idea,
            "enhancement_feedback": feedback.enhancement_feedback,
            "enhancement_type": feedback.enhancement_type,
            "quality_rating": feedback.blueprint_quality
        }
        feedback_data.append(feedback_entry)
        
        logger.info(f"Feedback stored. Total feedback count: {len(feedback_data)}")
        
        return {
            "success": True,
            "message": "Thank you! Your feedback helps improve our AI model.",
            "feedback_count": len(feedback_data)
        }
        
    except Exception as e:
        logger.error(f"Error storing feedback: {str(e)}")
        return {
            "success": False,
            "message": "Failed to store feedback"
        }

@router.get("/feedback/stats")
async def get_feedback_stats():
    """Get feedback statistics"""
    try:
        total_feedback = len(feedback_data)
        
        if total_feedback == 0:
            return {
                "total_feedback": 0,
                "enhancement_types": {},
                "average_rating": 0
            }
        
        # Calculate statistics
        enhancement_types = {}
        ratings = []
        
        for entry in feedback_data:
            # Count enhancement types
            enh_type = entry.get("enhancement_type", "unknown")
            enhancement_types[enh_type] = enhancement_types.get(enh_type, 0) + 1
            
            # Collect ratings
            if entry.get("quality_rating"):
                ratings.append(entry["quality_rating"])
        
        avg_rating = sum(ratings) / len(ratings) if ratings else 0
        
        return {
            "total_feedback": total_feedback,
            "enhancement_types": enhancement_types,
            "average_rating": round(avg_rating, 2),
            "total_ratings": len(ratings)
        }
        
    except Exception as e:
        logger.error(f"Error getting feedback stats: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to get feedback stats")


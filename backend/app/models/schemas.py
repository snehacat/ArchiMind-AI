from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional

class BlueprintRequest(BaseModel):
    idea: str = Field(..., min_length=5, max_length=500, description="Software project idea")

class ProjectFeasibility(BaseModel):
    complexity: str
    estimated_duration: str
    team_size: str
    commercial_potential: str
    deployment_readiness: str

class Blueprint(BaseModel):
    problem_statement: str
    project_overview: str
    functional_requirements: List[str]
    non_functional_requirements: List[str]
    user_roles: List[str]
    core_features: List[str]
    optional_features: List[str]
    recommended_tech_stack: Dict[str, Any]
    folder_structure: Dict[str, Any]
    database_tables: List[Dict[str, Any]]
    api_endpoints: List[Dict[str, Any]]
    high_level_architecture: str
    ibm_cloud_services: List[str]
    security_considerations: List[str]
    scalability: str
    development_roadmap: List[Dict[str, str]]
    future_scope: List[str]
    readme: str
    ppt_summary: List[str]
    project_feasibility: ProjectFeasibility

class BlueprintResponse(BaseModel):
    success: bool
    blueprint: Optional[Blueprint] = None
    error: Optional[str] = None

class HealthResponse(BaseModel):
    status: str
    service: str

class FeedbackRequest(BaseModel):
    original_idea: str = Field(..., description="Original project idea")
    enhancement_feedback: str = Field(..., description="User's enhancement feedback")
    enhancement_type: str = Field(..., description="Type of enhancement: refine, change, or expand")
    blueprint_quality: Optional[int] = Field(None, ge=1, le=5, description="Rating from 1-5")


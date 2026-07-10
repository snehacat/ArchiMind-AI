import json
from ibm_watsonx_ai.foundation_models import ModelInference
from ibm_watsonx_ai.metanames import GenTextParamsMetaNames as GenParams
from app.core.config import settings
from app.models.schemas import Blueprint
import logging

logger = logging.getLogger(__name__)

class WatsonService:
    def __init__(self):
        self.model = None
        self._initialized = False
    
    def _initialize_model(self):
        """Initialize IBM watsonx.ai model lazily on first use"""
        if self._initialized:
            return
        
        try:
            if not settings.validate_credentials():
                raise ValueError("IBM watsonx.ai credentials are not configured. Please set IBM_API_KEY and IBM_PROJECT_ID in .env file")
            
            logger.info("Initializing IBM watsonx.ai model...")
            
            # Create model instance with new SDK (v1.0+)
            self.model = ModelInference(
                model_id=settings.IBM_MODEL_ID,
                credentials={
                    "url": settings.IBM_URL,
                    "apikey": settings.IBM_API_KEY
                },
                project_id=settings.IBM_PROJECT_ID,
                params={
                    GenParams.MAX_NEW_TOKENS: 3000,
                    GenParams.TEMPERATURE: 0.1,
                    GenParams.TOP_P: 0.85,
                    GenParams.TOP_K: 30,
                    GenParams.REPETITION_PENALTY: 1.05
                }
            )
            
            self._initialized = True
            logger.info("✓ IBM watsonx.ai model initialized successfully")
        except Exception as e:
            logger.error(f"Failed to initialize IBM watsonx.ai model: {str(e)}")
            logger.error("Please verify:")
            logger.error("  1. IBM_API_KEY is valid")
            logger.error("  2. IBM_PROJECT_ID exists in your account")
            logger.error("  3. IBM_URL matches your region (au-syd)")
            logger.error("Get project ID from: https://dataplatform.cloud.ibm.com/wx/home?context=wx")
            raise ValueError(f"IBM watsonx.ai initialization failed: {str(e)}")
    
    def _create_prompt(self, idea: str) -> str:
        """Create an ultra-compact prompt for fast generation"""
        return f'''Generate blueprint JSON for: "{idea}"

Return ONLY this JSON structure with ALL fields filled:
{{"problem_statement":"2-3 sentence problem description","project_overview":"2-3 sentence solution overview","functional_requirements":["requirement 1","requirement 2","requirement 3","requirement 4","requirement 5","requirement 6"],"non_functional_requirements":["Performance","Scalability","Security","Usability","Maintainability","Reliability"],"user_roles":["role1","role2","role3"],"core_features":["feature 1","feature 2","feature 3","feature 4","feature 5","feature 6","feature 7","feature 8"],"optional_features":["optional feature 1","optional feature 2","optional feature 3","optional feature 4"],"recommended_tech_stack":{{"frontend":["React","TypeScript"],"backend":["Node.js","Python"],"database":["PostgreSQL"],"deployment":["IBM Cloud","Docker"],"additional":["Redis","Nginx"]}},"folder_structure":{{"frontend":["src/","public/","components/","services/","utils/"],"backend":["app/","api/","models/","services/","config/","tests/"]}},"database_tables":[{{"table_name":"users","columns":["id","username","email","password","created_at"],"relationships":["one-to-many with table2"]}},{{"table_name":"data","columns":["id","user_id","content","status"],"relationships":["belongs to users"]}}],"api_endpoints":[{{"method":"POST","path":"/api/auth/login","description":"User authentication","request":{{"email":"string","password":"string"}},"response":{{"token":"string","user":"object"}}}},{{"method":"GET","path":"/api/data","description":"Fetch data","request":{{"page":"number","limit":"number"}},"response":{{"data":"array","total":"number"}}}}],"high_level_architecture":"Brief architecture description with client-server model, data flow, and key components","ibm_cloud_services":["IBM Kubernetes Service","IBM Cloud Object Storage","IBM Watson"],"security_considerations":["JWT authentication","HTTPS encryption","Input validation","SQL injection prevention","CORS configuration"],"scalability":"Horizontal scaling with load balancers and microservices","development_roadmap":[{{"phase":"Phase 1: Setup","duration":"2 weeks","tasks":"Project setup, database design, basic auth"}},{{"phase":"Phase 2: Core Features","duration":"4 weeks","tasks":"Main functionality, API development"}},{{"phase":"Phase 3: Deployment","duration":"2 weeks","tasks":"Testing, optimization, deployment"}}],"future_scope":["AI integration","Mobile app","Analytics dashboard","Third-party integrations","Advanced reporting"],"readme":"# Project Title\\n\\nBrief project description\\n\\n## Features\\n- Feature 1\\n- Feature 2","ppt_summary":["Title: Project Name","Problem Statement","Proposed Solution","Key Features","Technology Stack","Development Roadmap"],"project_feasibility":{{"complexity":"Medium","estimated_duration":"8-10 weeks","team_size":"4-6 developers","commercial_potential":"High","deployment_readiness":"Cloud-ready with Docker"}}}}

Provide detailed, realistic content for each field. Return complete valid JSON only.'''
    
    def generate_blueprint(self, idea: str) -> Blueprint:
        """Generate software blueprint using IBM watsonx.ai"""
        try:
            # Initialize model on first use
            self._initialize_model()
            
            prompt = self._create_prompt(idea)
            logger.info(f"Generating blueprint for idea: {idea}")
            
            response = self.model.generate_text(prompt=prompt)
            logger.info("Received response from IBM watsonx.ai")
            
            # Log raw response for debugging
            logger.info(f"Raw response length: {len(response) if response else 0} characters")
            if response:
                logger.info(f"Raw response preview (first 500 chars): {response[:500]}")
            else:
                logger.error("Response is empty or None")
            
            if not response or not response.strip():
                raise ValueError("Received empty response from IBM watsonx.ai")
            
            response_text = response.strip()
            
            # Clean up response text - remove markdown code blocks if present
            if "```json" in response_text:
                # Extract JSON from markdown code block
                start = response_text.find("```json") + 7
                end = response_text.find("```", start)
                if end != -1:
                    response_text = response_text[start:end].strip()
            elif "```" in response_text:
                # Generic code block
                start = response_text.find("```") + 3
                end = response_text.find("```", start)
                if end != -1:
                    response_text = response_text[start:end].strip()
            
            # Try to find JSON object in response
            if not response_text.startswith("{"):
                # Look for first { in the response
                json_start = response_text.find("{")
                if json_start != -1:
                    logger.warning(f"Found JSON starting at position {json_start}, extracting...")
                    response_text = response_text[json_start:]
                else:
                    logger.error(f"No JSON object found in response")
                    logger.error(f"Full response: {response_text}")
                    raise ValueError("AI response does not contain a JSON object")
            
            # Find the end of JSON (last closing brace)
            if response_text.count("{") > 0:
                # Try to extract complete JSON by counting braces
                brace_count = 0
                json_end = -1
                for i, char in enumerate(response_text):
                    if char == "{":
                        brace_count += 1
                    elif char == "}":
                        brace_count -= 1
                        if brace_count == 0:
                            json_end = i + 1
                            break
                
                if json_end > 0:
                    response_text = response_text[:json_end]
            
            # Parse and validate JSON
            blueprint_data = json.loads(response_text)
            blueprint = Blueprint(**blueprint_data)
            
            logger.info("Blueprint generated successfully")
            return blueprint
            
        except json.JSONDecodeError as e:
            logger.error(f"JSON parsing error: {str(e)}")
            logger.error(f"Raw response (first 1000 chars): {response_text[:1000] if 'response_text' in locals() else 'N/A'}")
            raise ValueError(f"Failed to parse AI response as JSON: {str(e)}")
        except Exception as e:
            logger.error(f"Blueprint generation error: {str(e)}")
            raise

watson_service = WatsonService()

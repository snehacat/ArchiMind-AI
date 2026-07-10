import os
from dotenv import load_dotenv
from pydantic_settings import BaseSettings
from typing import Optional

load_dotenv()

class Settings(BaseSettings):
    IBM_API_KEY: str
    IBM_PROJECT_ID: str
    IBM_URL: str = "https://us-south.ml.cloud.ibm.com"
    IBM_MODEL_ID: str = "meta-llama/llama-3-3-70b-instruct"
    
    APP_NAME: str = "ArchiMind AI"
    APP_VERSION: str = "1.0.0"
    ENVIRONMENT: str = "development"
    ALLOWED_ORIGINS: str = "*"
    
    model_config = {
        "env_file": ".env",
        "case_sensitive": True,
        "extra": "allow"
    }
    
    def validate_credentials(self) -> bool:
        """Validate that required IBM credentials are set"""
        return bool(self.IBM_API_KEY and self.IBM_PROJECT_ID)

settings = Settings()

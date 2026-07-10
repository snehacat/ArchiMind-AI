import logging
import sys

def setup_logger():
    """Configure application logging"""
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
        handlers=[
            logging.StreamHandler(sys.stdout)
        ]
    )
    
    logger = logging.getLogger("uvicorn")
    logger.setLevel(logging.INFO)
    
    return logging.getLogger(__name__)

from pydantic import BaseModel

class AskDatasetRequest(BaseModel):
    question: str

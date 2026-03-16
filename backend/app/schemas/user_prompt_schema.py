from pydantic import BaseModel, Field
from typing import List
from datetime import date

class UserPromptInput(BaseModel):
    text: str
    date: date





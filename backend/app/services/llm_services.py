import requests
import json
from fastapi import HTTPException
from app.core.config import OLLAMA_URL, SYSTEM_PROMPT
from sqlalchemy.orm import Session
from app.models.auth_model import User
from app.models.tasks_model import PostTask
from datetime import date

def extract_tasks_from_llm(text: str, date: date, db: Session, current_user: User):
    try:
        tasks = (
            db.query(PostTask)
            .filter(PostTask.user_id == current_user.id, PostTask.date == date)
            .all()
        )

        tasks_json = [
            {
                "task": t.title,
                "start": str(t.start_time),
                "end": str(t.end_time)
            }
            for t in tasks
        ]

        print("Existing tasks:", tasks_json)

        payload = {
            "model": "llama3.1:8b",
            "messages": [
                {"role": "system", "content": SYSTEM_PROMPT},
                {
                    "role": "user",
                    "content": f"""
                        User request: {text}

                        Existing scheduled tasks:
                        {json.dumps(tasks_json, indent=2)}

                        Generate new tasks WITHOUT overlapping with existing tasks.
                        Return strictly valid JSON.
                    """
                }
            ],
            "temperature": 0,
            "stream": False
        }

        response = requests.post(OLLAMA_URL, json=payload)

        if response.status_code != 200:
            raise HTTPException(status_code=500, detail="LLM request failed")

        result = response.json()["message"]["content"]

        try:
            return json.loads(result)
        except json.JSONDecodeError:
            start = result.find("[")
            end = result.rfind("]") + 1
            return json.loads(result[start:end])

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
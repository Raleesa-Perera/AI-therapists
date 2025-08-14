from fastapi import FastAPI
from pydantic import BaseModel
from langchain.agents import initialize_agent, Tool
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain.tools import tool
from dotenv import load_dotenv
import os
import google.generativeai as genai
from langchain_core.tools import tool
from typing import Optional
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()

# Allow CORS from your frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # or "*" for all
    allow_credentials=True,
    allow_methods=["*"],  # Allow all methods including OPTIONS
    allow_headers=["*"],  # Allow all headers
)

# Load .env environment variables
load_dotenv()

# Configure Gemini API key
api_key = os.getenv("GEMINI_API_KEY")
genai.configure(api_key=api_key)

# Therapist database
therapists = [
    {
        "name": "Dr. Ayesha",
        "specialties": ["depression", "anxiety", "grief"],
        "style": "empathetic and calm",
        "approach": "CBT and mindfulness"
    },
    {
        "name": "Mr. Nimal",
        "specialties": ["stress", "work-life balance", "career burnout"],
        "style": "goal-oriented and practical",
        "approach": "solution-focused therapy"
    },
    {
        "name": "Ms. Tharani",
        "specialties": ["young adults", "self-esteem", "peer pressure"],
        "style": "friendly and supportive",
        "approach": "talk therapy"
    },
    {
        "name": "Dr. Ruwan Fernando",
        "specialties": ["PTSD", "military trauma", "substance abuse"],
        "style": "structured and resilient-focused",
        "approach": "trauma-informed CBT and EMDR"
    },
    {
        "name": "Ms. Kavindi Perera",
        "specialties": ["relationship issues", "marital conflict", "divorce"],
        "style": "compassionate and nonjudgmental",
        "approach": "emotionally-focused therapy"
    },
    {
        "name": "Dr. Shanaka Jayasuriya",
        "specialties": ["child behavior", "parenting", "ADHD"],
        "style": "playful and engaging with children",
        "approach": "play therapy and behavioral coaching"
    },
    {
        "name": "Ms. Amani Silva",
        "specialties": ["eating disorders", "body image", "self-harm"],
        "style": "gentle and empowering",
        "approach": "DBT and body-positive therapy"
    },
    {
        "name": "Mr. Zayan Iqbal",
        "specialties": ["LGBTQ+ support", "gender identity", "acceptance issues"],
        "style": "inclusive and affirming",
        "approach": "narrative therapy and acceptance commitment therapy"
    },
    {
        "name": "Dr. Hiruni Madushanka",
        "specialties": ["panic disorder", "phobias", "OCD"],
        "style": "calm and systematic",
        "approach": "exposure therapy and CBT"
    },
    {
        "name": "Mr. Lasith Gunaratne",
        "specialties": ["suicidal thoughts", "crisis intervention", "emotional regulation"],
        "style": "direct and crisis-trained",
        "approach": "dialectical behavior therapy (DBT)"
    }
]


# Pydantic model for request
class AssessmentResponse(BaseModel):
    mood: str
    sleep:str
    stress: str
    main: Optional[str]= None
    trauma :str
    goal: str

# Tool for therapist matching
@tool
def match_therapists(info: str) -> str:
    """
    Match suitable therapists based on a single combined input string.
    """
    text = info.lower()
    matched = []

    for t in therapists:
        matches = [s for s in t["specialties"] if s in text]
        if matches:
            matched.append(
                f"**Therapist: {t['name']}**\n"
                f"- Specialties: {', '.join(t['specialties'])}\n"
                f"- Style: {t['style']}\n"
                f"- Approach: {t['approach']}\n"
                f"- Matched keywords: {', '.join(matches)}\n"
            )

    if matched:
        return (
            "✅ Thank you for sharing how you're feeling. Based on your input, "
            "here are some therapists who might be a good fit for your current needs:\n\n"
            + "\n".join(matched)
            + "\n\nWe recommend reviewing their styles and approaches to see who resonates most with you."
        )
    else:
        fallback = therapists[2]  # Ms. Tharani
        return (
            "⚠️ While we couldn't find an exact match based on keywords, "
            "we suggest the following therapist who may still be a good fit:\n\n"
            f"**Therapist: {fallback['name']}**\n"
            f"- Specialties: {', '.join(fallback['specialties'])}\n"
            f"- Style: {fallback['style']}\n"
            f"- Approach: {fallback['approach']}\n\n"
            "We encourage you to explore this option or speak with one of our coordinators for more personalized support."
        )


# LLM setup using Gemini
llm = ChatGoogleGenerativeAI(
    model="models/gemini-1.5-flash",
    google_api_key=api_key,
    temperature=0.2,
)

# LangChain Agent setup
agent = initialize_agent(
    tools=[match_therapists],
    llm=llm,
    agent="chat-zero-shot-react-description",
    verbose=True,
    max_iterations=3,
)


# Endpoint to receive assessment and return matching therapists
@app.post("/match-therapist")
async def match(req: AssessmentResponse):
    #combined_text = f"{req.mood} {req.stress} {req.goal}"
    combined_text = " ".join(
        filter(None, [
            req.mood,
            req.sleep,
            req.stress,
            req.main,
            req.trauma,
            req.goal
        ])
    )

    query = f"Use the therapist matching tool for this user description: {combined_text}"
    response = agent.invoke(query)
    #return {"result": response}
    return {"result": response["output"]}


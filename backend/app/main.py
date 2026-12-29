from fastapi import FastAPI

app = FastAPI(title="codelibraryenhanced", version="1.0.0")

@app.get("/api/hello")
async def hello():
    return {
        "message" : "hello!"
    }

@app.get("/api/health")
async def health():
    return {
        "message" : "ok!"
    }
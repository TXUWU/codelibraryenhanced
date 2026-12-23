from fastapi import FastAPI

app = FastAPI(title="codelibraryenhanced", version="1.0.0")

@app.get("/api/hello")
async def hello():
    return {
        "message" : "hello!"
    }
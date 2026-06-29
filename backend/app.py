from fastapi import FastAPI
from routes.authRoute import router as AuthRouter
from fastapi.middleware.cors import CORSMiddleware

# fastapi instance
app = FastAPI()

# CORS ERROR
app.add_middleware(CORSMiddleware,  allow_headers=["*"],
    allow_methods=['GET','POST','PUT','PATCH','DELETE'],
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True)

# Routes
app.include_router(AuthRouter)

@app.get("/", tags=['health'])
def healthRoute():
    return {
        "msg":"Server is working correctly"
    }

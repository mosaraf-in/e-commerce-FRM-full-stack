from fastapi import APIRouter, Depends, UploadFile, File
from controllers import authController
from models import authModel
from typing import Annotated
from middlewares.VerifyToken import verifyToken


router = APIRouter(prefix="/api/v1/auth", tags=['auth'])

# register
@router.post("/register")
async def registerView(data: authModel.RegisterUser):
    return await authController.registerController(data)

@router.post("/login")
async def loginView(data: authModel.LoginUser):
    return await authController.loginController(data)

@router.get("/profile")
async def profileView(userId = Depends(verifyToken)):
    return await authController.profileController(userId)


@router.put("/update-avatar")
async def updateAvatar(avatar: Annotated[UploadFile, File()], userId = Depends(verifyToken)):
    return await authController.updateAvatarController(avatar,userId)

@router.put("/update-basic-details")
async def UpdateBasicDetails(data: authModel.UpdateBasicDetails , userId = Depends(verifyToken)):
    return await authController.updateBasicDetailsController(data, userId)


from config.db import user_collection, profile_collection
from fastapi import UploadFile, File
from models import authModel
from fastapi.exceptions import HTTPException
import bcrypt
import jwt
from config.Env import ENVConfig
from datetime import datetime, timedelta
import bson
from typing import Annotated
import config.cloudinaryConfig
import cloudinary.uploader

async def registerService(data: authModel.RegisterUser):
    check_exist = await user_collection.find_one({"email": data.email.lower()})
    
    if check_exist:
        raise HTTPException(status_code=400, detail="User Already Exist")
    
    # Password Encryption
    salt = bcrypt.gensalt()
    hash_string = bcrypt.hashpw(data.password.encode(),salt).decode()
    user_data = data.dict()
    user_data['password'] = hash_string
    del user_data['name']
    doc = await user_collection.insert_one(user_data)
    # profile
    user_profile = authModel.UserProfile(user_id=str(doc.inserted_id),name=data.name)
    await profile_collection.insert_one(user_profile.dict())
   
    
    # Token Genarate
    token = jwt.encode({
        "user_id": str(doc.inserted_id),
        "exp": datetime.utcnow()+timedelta(days=10),
        "iat": datetime.utcnow()
    }, ENVConfig.JWT_AUTH_SCREATE,algorithm="HS256")
    
    
    return {
        "msg": "Register succcesss",
        "token": token
    }
    
async def loginService(data: authModel.LoginUser):
    check_exist = await user_collection.find_one({"email": data.email.lower()})
    
    if not check_exist:
        raise HTTPException(status_code=400, detail="User Not Exist")
    
    is_match = bcrypt.checkpw(data.password.encode(), check_exist['password'].encode())
    if not is_match:
        raise HTTPException(status_code=400, detail="Invalid Credentials")

    token = jwt.encode({
        "user_id": str(check_exist['_id']),
        "exp": datetime.utcnow()+timedelta(days=10),
        "iat": datetime.utcnow()
    }, ENVConfig.JWT_AUTH_SCREATE,algorithm="HS256")
    
    return {
        "msg": "Login Success",
        "token": token
    }
    
async def profileService(userId: str):
    check_exist = await user_collection.find_one({"_id":bson.ObjectId(userId)},{
        "password":0
    })
    if not check_exist:
        raise HTTPException(status_code=404, detail="User Details Not Found")
    
    # del check_exist['password']
    profile =await profile_collection.find_one({"user_id": str(check_exist['_id'])})
    
    if not profile:
        raise HTTPException(status_code=404, detail="Profile Not Found")
    
    profile['_id'] = str(profile['_id'])
    profile.pop("user_id",None)
    if isinstance(profile.get("avatar"),dict): 
        profile['avatar'] = profile['avatar'].get('image_uri')
    # return {"user":check_exist, "profile": profile}
    return check_exist | profile
    


async def updateAvatarService(avatar:Annotated[UploadFile, File()], userId: str):
    
    exist = await profile_collection.find_one({"user_id": userId})
    if exist['avatar'] and exist['avatar']['image_uri']:
        cloudinary.uploader.destroy(exist['avatar']['public_id'])
        
    
    contents =await avatar.read()
  
    upload_result = cloudinary.uploader.upload(contents, folder="ecom_user_profile")
    
    await profile_collection.find_one_and_update({"user_id": userId},{
        "$set":{
            "avatar":{
                "image_uri":upload_result['secure_url'],
                "public_id":upload_result['public_id']
            },
            "update_at": datetime.now()
        }
    })
    return {
        "msg": "Avatar Updated Success"
        
    }
    
async def updateBasicDetailsService(data: authModel.UpdateBasicDetails, userId:str):
    check_exist = await profile_collection.find_one_and_update({"user_id":userId},{
        "$set":{
            "name":data.name,
            "update_at": datetime.now()
        }
    })
    if not check_exist:
        raise HTTPException(status_code=404, detail="User Details Not Found")
    
    return {
        "msg": "Details Updated Success"
        
    }
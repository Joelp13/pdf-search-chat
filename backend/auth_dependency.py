from fastapi.security import OAuth2PasswordBearer
from  fastapi import  Depends,HTTPException
from jose import jwt

oauth2_scheme=OAuth2PasswordBearer(tokenUrl="auth/login")

def get_current_user(token:str=Depends(oauth2_scheme)):
    try:
        payload=jwt.decode(token,"supersecretkey", algorithms=["HS256"])
        return payload["sub"]
    except:
        raise HTTPException(status_code=401,detail="Invalid token")
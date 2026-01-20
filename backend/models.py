from pydantic import BaseModel,EmailStr

class SearchRequest(BaseModel):
    document_id:str
    query:str

class UserCreate(BaseModel):
    email:EmailStr
    password:str

class UserLogin(BaseModel):
    email:EmailStr
    password:str
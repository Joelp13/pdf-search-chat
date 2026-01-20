from pymongo import MongoClient
client=MongoClient("mongodb://localhost:27017")

db=client["pdf_search"]

documents_col=db["documents"]
searches_col=db["searches"]
users_col=db["users"]
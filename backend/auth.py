from fastapi import APIRouter, HTTPException, status
from backend.database import users_col
from backend.models import UserCreate, UserLogin
from backend.auth_utils import hash_password, verify_password
from backend.jwt_utils import create_access_token

router = APIRouter(
    prefix="/auth",
    tags=["AUTH"]
)

# =========================
# REGISTER USER
# =========================
@router.post(
    "/register",
    status_code=status.HTTP_201_CREATED
)
def register(user: UserCreate):
    existing_user = users_col.find_one({"email": user.email})

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User already exists"
        )

    users_col.insert_one({
        "email": user.email,
        "password": hash_password(user.password)
    })

    return {
        "message": "User registered successfully"
    }

# =========================
# LOGIN USER
# =========================
@router.post("/login")
def login(user: UserLogin):
    db_user = users_col.find_one({"email": user.email})

    if not db_user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials"
        )

    if not verify_password(user.password, db_user["password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials"
        )

    access_token = create_access_token(
        data={"sub": user.email}
    )

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }

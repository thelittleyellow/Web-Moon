from fastapi import APIRouter, HTTPException, status, Depends
from motor.motor_asyncio import AsyncIOMotorClient
from models import Character, CharacterCreate
from auth import get_current_user
from typing import List
import os

router = APIRouter(prefix="/api/characters", tags=["characters"])

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

@router.get("/", response_model=List[Character])
async def get_all_characters():
    characters = await db.characters.find().to_list(1000)
    return [Character(**char) for char in characters]

@router.get("/{character_id}", response_model=Character)
async def get_character(character_id: str):
    character = await db.characters.find_one({"id": character_id})
    if not character:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Character not found"
        )
    return Character(**character)

@router.get("/name/{character_name}", response_model=Character)
async def get_character_by_name(character_name: str):
    # Case-insensitive search
    character = await db.characters.find_one(
        {"name": {"$regex": f"^{character_name}$", "$options": "i"}}
    )
    if not character:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Character '{character_name}' not found"
        )
    return Character(**character)

@router.post("/", response_model=Character, status_code=status.HTTP_201_CREATED)
async def create_character(
    character_data: CharacterCreate,
    current_user: dict = Depends(get_current_user)
):
    new_character = Character(**character_data.dict())
    await db.characters.insert_one(new_character.dict())
    return new_character

@router.delete("/{character_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_character(
    character_id: str,
    current_user: dict = Depends(get_current_user)
):
    result = await db.characters.delete_one({"id": character_id})
    if result.deleted_count == 0:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Character not found"
        )
    return None
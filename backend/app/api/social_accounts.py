from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.user import User

from app.schemas.social_account import (
    SocialAccountCreate,
    SocialAccountResponse,
)

from app.crud.social_account import (
    create_social_account,
    get_user_accounts,
    delete_social_account,
)

router = APIRouter(
    prefix="/api/social-accounts",
    tags=["Social Accounts"],
)


@router.get(
    "",
    response_model=list[SocialAccountResponse],
)
def list_accounts(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_user_accounts(
        db,
        current_user.id,
    )


@router.post(
    "",
    response_model=SocialAccountResponse,
)
def add_account(
    account: SocialAccountCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_social_account(
        db,
        current_user.id,
        account,
    )


@router.delete("/{account_id}")
def remove_account(
    account_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    delete_social_account(
        db,
        account_id,
        current_user.id,
    )

    return {
        "message": "Account removed successfully"
    }
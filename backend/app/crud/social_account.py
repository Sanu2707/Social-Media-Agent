from app.models.social_account import SocialAccount


def create_social_account(db, user_id, data):
    account = SocialAccount(
        user_id=user_id,
        **data.model_dump()
    )

    db.add(account)
    db.commit()
    db.refresh(account)

    return account


def get_user_accounts(db, user_id):
    return (
        db.query(SocialAccount)
        .filter(
            SocialAccount.user_id == user_id
        )
        .all()
    )


def delete_social_account(
    db,
    account_id,
    user_id,
):
    account = (
        db.query(SocialAccount)
        .filter(
            SocialAccount.id == account_id,
            SocialAccount.user_id == user_id,
        )
        .first()
    )

    if not account:
        return None

    db.delete(account)
    db.commit()

    return account
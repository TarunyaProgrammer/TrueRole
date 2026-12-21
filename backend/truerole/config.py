"""App settings, read from environment variables (see .env.example)."""

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = "postgresql+psycopg://truerole:truerole@localhost:5432/truerole"
    environment: str = "local"
    # Only accounts on this email domain may sign in (college login).
    allowed_email_domain: str = ""
    web_origin: str = "http://localhost:3000"


settings = Settings()

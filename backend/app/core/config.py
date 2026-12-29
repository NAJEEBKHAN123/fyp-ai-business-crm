from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "AI Business CRM"
    database_url: str = "sqlite:///./crm.db"
    secret_key: str = "change-this-in-development"
    jwt_algorithm: str = "HS256"
    access_token_minutes: int = 60
    ai_provider_url: str | None = None
    ollama_model: str | None = None
    ollama_url: str = "http://127.0.0.1:11434"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


settings = Settings()

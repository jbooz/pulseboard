# Architecture

```mermaid
flowchart LR
  Client[Browser / API Client] --> App[Express API]
  App --> I18n[i18n Catalogs]
  App --> Logs[Structured JSON Logs]
from fastapi.testclient import TestClient

from main import app

client = TestClient(app)


def test_health_reports_healthy():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy"}


def test_protected_route_requires_auth():
    response = client.get("/api/auth/me")
    assert response.status_code == 401


def test_soil_latest_without_readings_returns_404():
    response = client.get("/api/soil/latest")
    assert response.status_code == 404


def test_login_rejects_missing_fields_with_422():
    response = client.post("/api/auth/login", json={})
    assert response.status_code == 422


def test_cors_does_not_allow_unknown_origin():
    response = client.get("/health", headers={"Origin": "https://evil.example"})
    assert "access-control-allow-origin" not in response.headers

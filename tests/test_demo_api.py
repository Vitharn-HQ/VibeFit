"""Synthetic local API smoke tests. No network or production data."""
import asyncio
import importlib.util
import json
from pathlib import Path

import httpx

source = Path(__file__).resolve().parents[1] / "code/backend/main.py"
spec = importlib.util.spec_from_file_location("labs_demo_api", source)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
CASES = json.loads("[[\"GET\",\"/\",null,200],[\"GET\",\"/health\",null,200],[\"GET\",\"/api/exercises\",null,200],[\"GET\",\"/api/sessions\",null,200],[\"GET\",\"/api/analytics\",null,200],[\"GET\",\"/api/goals\",null,200],[\"POST\",\"/api/motion-data\",{\"joint\":\"sample\"},200],[\"POST\",\"/api/exercises/1/complete\",{\"accuracy\":85,\"calories\":100},200],[\"POST\",\"/api/exercises/999/complete\",{},404]]")

async def main():
    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=module.app), base_url="http://testserver") as client:
        for method, path, body, expected_status in CASES:
            response = await client.request(method, path, json=body)
            assert response.status_code == expected_status, (method, path, response.status_code, response.text)
            assert response.headers.get("X-Vitharn-Demo") == "synthetic"
            response.json()
            print("PASS", method, path, expected_status)
        allowed = await client.options("/", headers={"Origin":"http://127.0.0.1:5173", "Access-Control-Request-Method":"GET"})
        assert allowed.status_code == 200
        rejected = await client.options("/", headers={"Origin":"https://example.invalid", "Access-Control-Request-Method":"GET"})
        assert rejected.status_code == 400
        print("PASS CORS local allow / remote reject")

    print("PASS 9 API cases + 2 CORS preflights")

if __name__ == "__main__":
    asyncio.run(main())

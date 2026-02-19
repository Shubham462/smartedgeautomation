"""
Backend API Tests for Smart Edge Automation Chatbot
Tests: /api/chat endpoint, /api/status, /api/contact
"""

import pytest
import requests
import os
import uuid

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')


class TestHealthCheck:
    """Basic API health check tests"""
    
    def test_api_root_accessible(self):
        """Test that API root endpoint is accessible"""
        response = requests.get(f"{BASE_URL}/api/")
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        assert "Smart Edge Automation" in data["message"]
        print(f"✓ API root accessible: {data['message']}")


class TestStatusEndpoint:
    """Status endpoint CRUD tests"""
    
    def test_create_status_check(self):
        """Test creating a status check"""
        payload = {"client_name": "TEST_pytest_client"}
        response = requests.post(f"{BASE_URL}/api/status", json=payload)
        assert response.status_code == 200
        data = response.json()
        assert "id" in data
        assert data["client_name"] == "TEST_pytest_client"
        assert "timestamp" in data
        print(f"✓ Status check created with ID: {data['id']}")
    
    def test_get_status_checks(self):
        """Test retrieving status checks"""
        response = requests.get(f"{BASE_URL}/api/status")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"✓ Retrieved {len(data)} status checks")


class TestContactEndpoint:
    """Contact form endpoint tests"""
    
    def test_submit_contact_form(self):
        """Test submitting a contact form"""
        payload = {
            "name": "TEST_John Doe",
            "email": "test@example.com",
            "service": "Website Development",
            "message": "I need a website built for my business"
        }
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 200
        data = response.json()
        assert "id" in data
        assert data["name"] == "TEST_John Doe"
        assert data["email"] == "test@example.com"
        assert data["service"] == "Website Development"
        print(f"✓ Contact form submitted with ID: {data['id']}")
    
    def test_get_contact_submissions(self):
        """Test retrieving contact submissions"""
        response = requests.get(f"{BASE_URL}/api/contact")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"✓ Retrieved {len(data)} contact submissions")
    
    def test_submit_contact_form_invalid_email(self):
        """Test submitting contact form with invalid email"""
        payload = {
            "name": "TEST_Jane Doe",
            "email": "invalid-email",
            "service": "Mobile App",
            "message": "Test message"
        }
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        # Should return 422 for validation error
        assert response.status_code == 422
        print("✓ Invalid email correctly rejected with 422")


class TestChatEndpoint:
    """Chatbot API endpoint tests - Core functionality"""
    
    def test_chat_endpoint_returns_response(self):
        """Test that chat endpoint returns a valid response"""
        session_id = f"TEST_session_{uuid.uuid4().hex[:8]}"
        payload = {
            "session_id": session_id,
            "message": "Hello, what services do you offer?"
        }
        response = requests.post(f"{BASE_URL}/api/chat", json=payload, timeout=30)
        assert response.status_code == 200
        data = response.json()
        assert "response" in data
        assert "session_id" in data
        assert data["session_id"] == session_id
        assert len(data["response"]) > 0
        print(f"✓ Chat response received: {data['response'][:100]}...")
    
    def test_chat_response_is_contextual(self):
        """Test that AI response is contextually relevant to services"""
        session_id = f"TEST_session_{uuid.uuid4().hex[:8]}"
        payload = {
            "session_id": session_id,
            "message": "What services does Smart Edge Automation provide?"
        }
        response = requests.post(f"{BASE_URL}/api/chat", json=payload, timeout=30)
        assert response.status_code == 200
        data = response.json()
        assert "response" in data
        # Check response contains relevant service keywords
        response_text = data["response"].lower()
        service_keywords = ["website", "mobile", "app", "automation", "ai", "crm", "development", "design"]
        has_relevant_keyword = any(keyword in response_text for keyword in service_keywords)
        assert has_relevant_keyword, f"Response should mention services, got: {data['response'][:200]}"
        print(f"✓ AI response is contextually relevant to services")
    
    def test_chat_session_persistence(self):
        """Test that chat maintains session context"""
        session_id = f"TEST_session_{uuid.uuid4().hex[:8]}"
        
        # First message
        payload1 = {
            "session_id": session_id,
            "message": "I need a website for my restaurant business"
        }
        response1 = requests.post(f"{BASE_URL}/api/chat", json=payload1, timeout=30)
        assert response1.status_code == 200
        data1 = response1.json()
        print(f"✓ First message sent, response: {data1['response'][:100]}...")
        
        # Follow-up message in same session
        payload2 = {
            "session_id": session_id,
            "message": "How long will it take?"
        }
        response2 = requests.post(f"{BASE_URL}/api/chat", json=payload2, timeout=30)
        assert response2.status_code == 200
        data2 = response2.json()
        # Session should be maintained
        assert data2["session_id"] == session_id
        print(f"✓ Follow-up message received response: {data2['response'][:100]}...")
    
    def test_chat_missing_message(self):
        """Test chat endpoint with missing message field"""
        payload = {
            "session_id": "test_session"
        }
        response = requests.post(f"{BASE_URL}/api/chat", json=payload)
        # Should return 422 for validation error
        assert response.status_code == 422
        print("✓ Missing message correctly rejected with 422")
    
    def test_chat_missing_session_id(self):
        """Test chat endpoint with missing session_id field"""
        payload = {
            "message": "Hello"
        }
        response = requests.post(f"{BASE_URL}/api/chat", json=payload)
        # Should return 422 for validation error
        assert response.status_code == 422
        print("✓ Missing session_id correctly rejected with 422")
    
    def test_chat_with_empty_message(self):
        """Test chat endpoint with empty message"""
        session_id = f"TEST_session_{uuid.uuid4().hex[:8]}"
        payload = {
            "session_id": session_id,
            "message": ""
        }
        response = requests.post(f"{BASE_URL}/api/chat", json=payload, timeout=30)
        # API should still return 200 with some response
        assert response.status_code == 200
        data = response.json()
        assert "response" in data
        print(f"✓ Empty message handled, response: {data['response'][:100]}...")


if __name__ == "__main__":
    pytest.main([__file__, "-v", "--tb=short"])

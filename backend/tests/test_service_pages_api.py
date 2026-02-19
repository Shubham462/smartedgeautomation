"""
Backend API Tests for Smart Edge Automation Service Pages
Tests contact form submission, API health, and data validation
"""
import pytest
import requests
import os

# Get BASE_URL from environment
BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

class TestHealthCheck:
    """Health check endpoint tests"""
    
    def test_api_root_returns_200(self):
        """Test that API root endpoint is accessible"""
        response = requests.get(f"{BASE_URL}/api/")
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        assert data["message"] == "Smart Edge Automation API"
        print(f"SUCCESS: API root returns {data}")


class TestContactEndpoint:
    """Contact form submission tests"""
    
    def test_contact_form_submission_success(self):
        """Test successful contact form submission"""
        payload = {
            "name": "TEST_ServicePage_User",
            "email": "test@example.com",
            "service": "Website Development",
            "message": "Phone: +1234567890 | Company: TEST Company | Message: Test inquiry from service page"
        }
        
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        
        # Status assertion
        assert response.status_code == 200
        
        # Data assertions
        data = response.json()
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["service"] == payload["service"]
        assert data["message"] == payload["message"]
        assert "id" in data
        assert "timestamp" in data
        print(f"SUCCESS: Contact submission created with ID: {data['id']}")
    
    def test_contact_form_all_services(self):
        """Test contact form submission for all 6 services"""
        services = [
            "Website Development",
            "Application Development",
            "Creative Design",
            "AI Automation",
            "CRM Solutions",
            "Business Automation"
        ]
        
        for service in services:
            payload = {
                "name": f"TEST_{service.replace(' ', '_')}_User",
                "email": f"test_{service.replace(' ', '').lower()}@example.com",
                "service": service,
                "message": f"Test inquiry for {service}"
            }
            
            response = requests.post(f"{BASE_URL}/api/contact", json=payload)
            assert response.status_code == 200
            data = response.json()
            assert data["service"] == service
            print(f"SUCCESS: Contact form works for service: {service}")
    
    def test_contact_form_invalid_email(self):
        """Test contact form rejects invalid email"""
        payload = {
            "name": "TEST_Invalid_Email",
            "email": "not-a-valid-email",  # Invalid email format
            "service": "Website Development",
            "message": "Test with invalid email"
        }
        
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        
        # Should return 422 for validation error
        assert response.status_code == 422
        print("SUCCESS: Invalid email rejected with 422")
    
    def test_contact_form_missing_required_fields(self):
        """Test contact form requires all mandatory fields"""
        # Missing name
        payload = {
            "email": "test@example.com",
            "service": "Website Development",
            "message": "Test message"
        }
        
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 422
        print("SUCCESS: Missing name field rejected")
        
        # Missing email
        payload = {
            "name": "TEST_User",
            "service": "Website Development",
            "message": "Test message"
        }
        
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 422
        print("SUCCESS: Missing email field rejected")
    
    def test_get_contact_submissions(self):
        """Test retrieving contact submissions"""
        response = requests.get(f"{BASE_URL}/api/contact")
        
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"SUCCESS: Retrieved {len(data)} contact submissions")


class TestStatusEndpoint:
    """Status check endpoint tests"""
    
    def test_post_status_check(self):
        """Test creating a status check"""
        payload = {
            "client_name": "TEST_ServicePage_Client"
        }
        
        response = requests.post(f"{BASE_URL}/api/status", json=payload)
        
        assert response.status_code == 200
        data = response.json()
        assert data["client_name"] == payload["client_name"]
        assert "id" in data
        assert "timestamp" in data
        print(f"SUCCESS: Status check created with ID: {data['id']}")
    
    def test_get_status_checks(self):
        """Test retrieving status checks"""
        response = requests.get(f"{BASE_URL}/api/status")
        
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"SUCCESS: Retrieved {len(data)} status checks")


if __name__ == "__main__":
    pytest.main([__file__, "-v", "--tb=short"])

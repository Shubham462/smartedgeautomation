#!/usr/bin/env python3

import requests
import json
import sys
from datetime import datetime
from typing import Dict, Any

class SmartEdgeAPITester:
    def __init__(self, base_url="https://smart-edge-preview.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name: str, success: bool, details: str = ""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
        
        result = {
            "test_name": name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        }
        self.test_results.append(result)
        
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} - {name}")
        if details:
            print(f"    Details: {details}")

    def test_api_root(self) -> bool:
        """Test the root API endpoint"""
        try:
            response = requests.get(f"{self.base_url}/api/", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                data = response.json()
                details += f", Response: {data}"
            self.log_test("API Root Endpoint", success, details)
            return success
        except Exception as e:
            self.log_test("API Root Endpoint", False, f"Error: {str(e)}")
            return False

    def test_contact_form_submission(self) -> bool:
        """Test contact form submission"""
        test_data = {
            "name": "Test User",
            "email": "test@example.com",
            "service": "Website Development", 
            "message": "This is a test message from automated testing."
        }
        
        try:
            response = requests.post(
                f"{self.base_url}/api/contact", 
                json=test_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                data = response.json()
                # Verify response structure
                required_fields = ["id", "name", "email", "service", "message", "timestamp"]
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    success = False
                    details += f", Missing fields: {missing_fields}"
                else:
                    details += f", Submission ID: {data.get('id')}"
            
            self.log_test("Contact Form Submission", success, details)
            return success
            
        except Exception as e:
            self.log_test("Contact Form Submission", False, f"Error: {str(e)}")
            return False

    def test_contact_form_validation(self) -> bool:
        """Test contact form validation with invalid data"""
        invalid_data = {
            "name": "",  # Empty name should fail
            "email": "invalid-email",  # Invalid email
            "service": "",
            "message": ""
        }
        
        try:
            response = requests.post(
                f"{self.base_url}/api/contact",
                json=invalid_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            # Should return 422 for validation error
            success = response.status_code == 422
            details = f"Status: {response.status_code} (Expected 422 for validation error)"
            
            self.log_test("Contact Form Validation", success, details)
            return success
            
        except Exception as e:
            self.log_test("Contact Form Validation", False, f"Error: {str(e)}")
            return False

    def test_get_contact_submissions(self) -> bool:
        """Test retrieving contact submissions"""
        try:
            response = requests.get(f"{self.base_url}/api/contact", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                data = response.json()
                if isinstance(data, list):
                    details += f", Found {len(data)} submissions"
                else:
                    success = False
                    details += ", Response is not a list"
            
            self.log_test("Get Contact Submissions", success, details)
            return success
            
        except Exception as e:
            self.log_test("Get Contact Submissions", False, f"Error: {str(e)}")
            return False

    def test_status_endpoint(self) -> bool:
        """Test status check endpoint"""
        test_data = {"client_name": "test_client"}
        
        try:
            response = requests.post(
                f"{self.base_url}/api/status",
                json=test_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                data = response.json()
                required_fields = ["id", "client_name", "timestamp"]
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    success = False
                    details += f", Missing fields: {missing_fields}"
                else:
                    details += f", Status ID: {data.get('id')}"
            
            self.log_test("Status Endpoint", success, details)
            return success
            
        except Exception as e:
            self.log_test("Status Endpoint", False, f"Error: {str(e)}")
            return False

    def run_all_tests(self) -> Dict[str, Any]:
        """Run all API tests"""
        print("🚀 Starting Smart Edge Automation API Tests...")
        print("=" * 50)
        
        # Test API connectivity first
        if not self.test_api_root():
            print("⚠️  API root endpoint failed - stopping tests")
            return self.get_summary()
        
        # Run individual tests
        self.test_contact_form_submission()
        self.test_contact_form_validation()
        self.test_get_contact_submissions()
        self.test_status_endpoint()
        
        return self.get_summary()

    def get_summary(self) -> Dict[str, Any]:
        """Get test summary"""
        success_rate = (self.tests_passed / self.tests_run * 100) if self.tests_run > 0 else 0
        
        print("\n" + "=" * 50)
        print(f"📊 Test Summary: {self.tests_passed}/{self.tests_run} passed ({success_rate:.1f}%)")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
        else:
            print("⚠️  Some tests failed - check details above")
        
        return {
            "total_tests": self.tests_run,
            "passed_tests": self.tests_passed,
            "failed_tests": self.tests_run - self.tests_passed,
            "success_rate": success_rate,
            "test_results": self.test_results
        }

def main():
    """Main test runner"""
    tester = SmartEdgeAPITester()
    summary = tester.run_all_tests()
    
    # Exit with error code if tests failed
    return 0 if summary["failed_tests"] == 0 else 1

if __name__ == "__main__":
    sys.exit(main())
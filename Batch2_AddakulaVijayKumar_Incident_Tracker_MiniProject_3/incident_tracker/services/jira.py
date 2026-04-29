import requests
import base64
from incident_tracker.utils.decorators import log_call, retry
from incident_tracker.config import MOCK_API, JIRA_URL, JIRA_EMAIL, JIRA_TOKEN

@log_call
@retry(times=3)
def create_ticket(incident):
    priority_map = {'critical': 'Highest', 'high': 'High', 'medium': 'Medium', 'low': 'Low'}
    payload = {
        "fields": {
            "project": {"key": "SNJ"},
            "summary": incident.title,
            "description": incident.description,
            "issuetype": {"name": "Task"},
            "priority": {"name": priority_map.get(incident.severity, "Lowest")},
            "labels": [incident.assigned_team.replace(" ", "_")]
        }
    }

    if MOCK_API:
        print(f"[MOCK] Jira Ticket created for {incident.id}: {payload}")
        return f"KAN-{incident.id[-3:]}"

    auth_str = f"{JIRA_EMAIL}:{JIRA_TOKEN}"
    encoded_auth = base64.b64encode(auth_str.encode()).decode()
    headers = {
        "Authorization": f"Basic {encoded_auth}",
        "Content-Type": "application/json"
    }

    endpoint = f"{JIRA_URL.rstrip('/')}/rest/api/2/issue"
    response = requests.post(endpoint, headers=headers, json=payload)
    response.raise_for_status()
    return response.json().get('key')

import requests
import base64
from incident_tracker.utils.decorators import log_call, retry
from incident_tracker.config import MOCK_API, AZURE_URL, AZURE_PAT

@log_call
@retry(times=3)
def create_ticket(incident):
    priority_map = {'critical': 1, 'high': 2, 'medium': 3, 'low': 4}
    
    payload = [
        {
            "op": "add",
            "path": "/fields/System.Title",
            "value": incident.title
        },
        {
            "op": "add",
            "path": "/fields/Microsoft.VSTS.Common.Priority",
            "value": priority_map.get(incident.severity, 4)
        },
        {
            "op": "add",
            "path": "/fields/System.AssignedTo",
            "value": incident.assigned_team
        }
    ]

    if True: # Forcing mock mode for Azure Boards since we don't have real credentials

        print(f"[MOCK] Azure Boards Ticket created for {incident.id}: {payload}")
        return f"AZURE-{incident.id[-3:]}"

    encoded_pat = base64.b64encode(f":{AZURE_PAT}".encode()).decode()
    headers = {
        "Authorization": f"Basic {encoded_pat}",
        "Content-Type": "application/json-patch+json"
    }

    response = requests.post(AZURE_URL, headers=headers, json=payload)
    response.raise_for_status()
    return response.json().get('id')

import requests
from incident_tracker.utils.decorators import log_call, retry
from incident_tracker.config import MOCK_API, SNOW_URL, SNOW_USER, SNOW_PASS

@log_call
@retry(times=3)
def create_ticket(incident):
    urgency_map = {'critical': 1, 'high': 1, 'medium': 2, 'low': 3}
    payload = {
        "short_description": incident.title,
        "description": incident.description,
        "urgency": urgency_map.get(incident.severity, 3),
        "category": incident.__class__.__name__.replace("Incident", "").lower(),
        "assignment_group": incident.assigned_team
    }

    if MOCK_API:
        print(f"[MOCK] ServiceNow Ticket created for {incident.id}: {payload}")
        return f"MOCK-SNOW-{incident.id[-3:]}"

    endpoint = f"{SNOW_URL.rstrip('/')}/api/now/table/incident"
    response = requests.post(
        endpoint,
        auth=(SNOW_USER, SNOW_PASS),
        json=payload
    )
    response.raise_for_status()
    data = response.json()
    return data.get('result', {}).get('sys_id')

import json
import argparse
import os

from incident_tracker.models.incident import Incident, NetworkIncident, AppIncident, SecurityIncident, GeneralIncident, IncidentIterator, batch_incidents
from incident_tracker.models.report import ReportGenerator
from incident_tracker.utils.classifier import detect_type
from incident_tracker.services import servicenow, jira, azure_boards

def load_incidents(filepath):
    with open(filepath, 'r') as f:
        raw_data = json.load(f)
    
    incidents = []
    for data in raw_data:
        Incident.validate_schema(data)
        
        combined_text = f"{data['title']} {data['description']}"
        i_type = detect_type(combined_text)
        
        if i_type == 'network':
            inc = NetworkIncident(**data)
        elif i_type == 'security':
            inc = SecurityIncident(**data)
        elif i_type == 'app':
            inc = AppIncident(**data)
        else:
            inc = GeneralIncident(**data)
            
        inc.classify()
        incidents.append(inc)
    
    return incidents

def main():
    parser = argparse.ArgumentParser(description='IT Incident Auto-Triage & Tracker')
    parser.add_argument('--severity', type=str, choices=['critical', 'high', 'medium', 'low'], help='Filter incidents to process by severity')
    args = parser.parse_args()

    data_path = os.path.join(os.path.dirname(__file__), 'data', 'incidents.json')
    print(f"Loading incidents from {data_path}...")
    all_incidents = load_incidents(data_path)
    
    iterator = IncidentIterator(all_incidents, severity=args.severity)
    filtered_incidents = list(iterator)
    
    print(f"Processing {len(filtered_incidents)} incidents...")
    
    for batch in batch_incidents(filtered_incidents, batch_size=3):
        for incident in batch:
            print(f"Processing incident: {incident}")
            
            snow_id = servicenow.create_ticket(incident)
            jira_id = jira.create_ticket(incident)
            azure_id = azure_boards.create_ticket(incident)
            
            incident.ticket_ids['snow'] = snow_id
            incident.ticket_ids['jira'] = jira_id
            incident.ticket_ids['azure'] = azure_id
            
            if isinstance(incident, NetworkIncident):
                incident.escalate()
            elif isinstance(incident, AppIncident):
                incident.get_stack_trace()
            elif isinstance(incident, SecurityIncident):
                incident.notify_soc()

    print("Generating reports...")
    report_gen = ReportGenerator(filtered_incidents)
    report_gen.generate_html()
    report_gen.export_json()
    print("Execution complete.")

if __name__ == '__main__':
    main()

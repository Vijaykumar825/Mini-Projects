from datetime import datetime

class Incident:
    @staticmethod
    def validate_schema(data):
        required_keys = ['id', 'title', 'description', 'reported_by', 'timestamp', 'assigned_team']
        for key in required_keys:
            if key not in data:
                raise ValueError(f"Missing required key: {key}")

    def __init__(self, id, title, description, reported_by, timestamp, assigned_team):
        self.id = id
        self.title = title
        self.description = description
        self.reported_by = reported_by
        self.timestamp = datetime.fromisoformat(timestamp.replace('Z', '+00:00'))
        self.assigned_team = assigned_team
        self._severity = None  # private — set by classify()
        self.ticket_ids = {}   # populated after API calls

    def classify(self):
        raise NotImplementedError('Subclasses must implement classify()')

    @property
    def severity(self):
        return self._severity

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'severity': self.severity,
            'assigned_team': self.assigned_team,
            'timestamp': self.timestamp.isoformat(),
            'ticket_ids': self.ticket_ids,
            'type': self.__class__.__name__.replace("Incident", "").lower()
        }

    def __str__(self):
        return f"[{self.severity.upper() if self.severity else 'UNCLASSIFIED'}] {self.id}: {self.title}"

    def __repr__(self):
        return f"{self.__class__.__name__}({self.id}, {self.severity})"

    def __lt__(self, other):
        severity_map = {'critical': 0, 'high': 1, 'medium': 2, 'low': 3}
        s1 = severity_map.get(self.severity, 4)
        s2 = severity_map.get(other.severity, 4)
        return s1 < s2


class NetworkIncident(Incident):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.affected_host = None
        self.protocol = None

    def classify(self):
        from incident_tracker.utils.classifier import detect_severity
        combined_text = f"{self.title} {self.description}"
        self._severity = detect_severity(combined_text)

        import re
        ip_match = re.search(r'\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b', combined_text)
        if ip_match:
            self.affected_host = ip_match.group(0)

        protocol_match = re.search(r'\b(TCP|UDP|ICMP)\b', combined_text, re.IGNORECASE)
        if protocol_match:
            self.protocol = protocol_match.group(1).upper()

    def escalate(self):
        print(f"Paging on-call network team for {self.id}...")


class AppIncident(Incident):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.app_name = None
        self.error_code = None

    def classify(self):
        from incident_tracker.utils.classifier import detect_severity
        combined_text = f"{self.title} {self.description}"
        self._severity = detect_severity(combined_text)

        import re
        error_match = re.search(r'\b(HTTP-?\d{3}|NullPointerException)\b', combined_text, re.IGNORECASE)
        if error_match:
            self.error_code = error_match.group(1)

    def get_stack_trace(self):
        return "Mock stack trace content..."


class SecurityIncident(Incident):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.threat_type = None
        self.source_ip = None

    def classify(self):
        from incident_tracker.utils.classifier import detect_severity
        combined_text = f"{self.title} {self.description}"
        self._severity = detect_severity(combined_text)

        import re
        threat_match = re.search(r'\b(breach|ransomware|brute-force|malware|phishing)\b', combined_text, re.IGNORECASE)
        if threat_match:
            self.threat_type = threat_match.group(1)

    def notify_soc(self):
        print(f"Sending SOC alert for {self.id}...")


class GeneralIncident(Incident):
    def classify(self):
        from incident_tracker.utils.classifier import detect_severity
        combined_text = f"{self.title} {self.description}"
        self._severity = detect_severity(combined_text)


class IncidentIterator:
    def __init__(self, incidents, severity=None):
        self.incidents = incidents
        self.severity = severity
        self.index = 0

    def __iter__(self):
        return self

    def __next__(self):
        while self.index < len(self.incidents):
            incident = self.incidents[self.index]
            self.index += 1
            if self.severity is None or incident.severity == self.severity:
                return incident
        raise StopIteration

def batch_incidents(incidents, batch_size=3):
    """Yield incidents in batches of batch_size."""
    for i in range(0, len(incidents), batch_size):
        yield incidents[i : i + batch_size]

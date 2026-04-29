import re

PATTERNS = {
    'network': re.compile(r'\b(?:(?:\d{1,3}\.){3}\d{1,3}|TCP|UDP|ICMP|VLAN|switch|firewall)\b', re.IGNORECASE),
    'security': re.compile(r'\b(?:breach|ransomware|brute-force|malware|phishing|unauthorized)\b', re.IGNORECASE),
    'app': re.compile(r'\b(?:error code|NullPointerException|HTTP-?\d{3}|stack trace|timeout|exception|failing)\b', re.IGNORECASE),
    'critical_kw': re.compile(r'\b(?:outage|down|breach|ransomware)\b|(?<!non-)production', re.IGNORECASE),
    'high_kw': re.compile(r'\b(?:timeout|failing|unavailable|unreachable|nullpointerexception)\b', re.IGNORECASE),
    'medium_kw': re.compile(r'\b(?:slow|degraded|warning|intermittent)\b', re.IGNORECASE)
}

def detect_type(text: str) -> str:
    """Returns 'network', 'security', 'app', or 'general'."""
    if PATTERNS['network'].search(text):
        return 'network'
    if PATTERNS['security'].search(text):
        return 'security'
    if PATTERNS['app'].search(text):
        return 'app'
    return 'general'

def detect_severity(text: str) -> str:
    """Returns 'critical', 'high', 'medium', or 'low'."""
    if PATTERNS['critical_kw'].search(text):
        return 'critical'
    if PATTERNS['high_kw'].search(text):
        return 'high'
    if PATTERNS['medium_kw'].search(text):
        return 'medium'
    return 'low'


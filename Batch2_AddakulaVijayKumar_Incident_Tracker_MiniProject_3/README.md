# IT Incident Auto-Triage & Tracker
A Python CLI application mapping mock IT incidents to ServiceNow, Jira, and Azure Boards APIs based on auto-classification regex rules.

## Setup
1. Requires Python 3.8+
2. Install dependencies (if you plan to use live APIs instead of mock mode, though `requests` is standard third-party):
   ```bash
   pip install requests
   ```

## Configuration
Inside `incident_tracker/config.py`, the `MOCK_API` flag is set to `True` by default. This enables offline demonstration of the pipeline without requiring live service credentials. Setting this to `False` will trigger actual API calls against the configured endpoints.

## Usage
Run the CLI without arguments to process the default batch of incidents:
```bash
$env:PYTHONPATH="."
python incident_tracker/main.py
```

### Filtering by Severity (Stretch Goal)
You can filter incidents to only process a particular severity level:
```bash
$env:PYTHONPATH="."
python incident_tracker/main.py --severity critical
```

## Features Delivered
- Robust Abstract `Incident` class with `AppIncident`, `NetworkIncident`, `SecurityIncident`.
- Custom Iterator Protocol `IncidentIterator`.
- Helper implementations utilizing `map`, `filter`, and `reduce`.
- Complete JSON Parsing, robust validation schema.
- Uses `yield` generators (`batch_incidents`, `export_json` generator expressions).
- Implements Regex classifiers for severity and category determination mapping.
- @log_call and @retry decorators seamlessly applied.
- Auto Generates a stylized visual HTML reporting document showing pipeline output in `output/report.html`.

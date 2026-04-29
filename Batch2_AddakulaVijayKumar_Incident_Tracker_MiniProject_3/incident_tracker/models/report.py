import json
import os
from datetime import datetime

class ReportGenerator:
    def __init__(self, incidents):
        self.incidents = incidents
        self.output_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'output')
        os.makedirs(self.output_dir, exist_ok=True)

    def generate_html(self):
        output_file = os.path.join(self.output_dir, 'report.html')
        now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        
        # Summary calculations
        total_incidents = len(self.incidents)
        # Using a generator expression to calculate critical incidents
        critical_count = sum(1 for i in self.incidents if i.severity == 'critical')
        high_count = sum(1 for i in self.incidents if i.severity == 'high')
        medium_count = sum(1 for i in self.incidents if i.severity == 'medium')
        low_count = sum(1 for i in self.incidents if i.severity == 'low')
        
        # Breakdown by Type
        from incident_tracker.utils.helpers import count_by_team
        teams = count_by_team(self.incidents)
        team_breakdown = "".join([f"<span class='badge team'>{team}: {count}</span>" for team, count in teams.items()])
        
        type_counts = {}
        for inc in self.incidents:
            t = inc.__class__.__name__.replace("Incident", "").lower()
            type_counts[t] = type_counts.get(t, 0) + 1
            
        type_breakdown = "".join([f"<span class='badge type-{t}'>{t}: {count}</span>" for t, count in type_counts.items()])
        
        # Breakdown by Severity
        severity_counts = {'critical': critical_count, 'high': high_count, 'medium': medium_count, 'low': low_count}
        severity_breakdown = "".join([f"<span class='badge severity-{sev}'>{sev}: {count}</span>" for sev, count in severity_counts.items() if count > 0])
        
        rows = ""
        for inc in sorted(self.incidents):
            ticket_str = " ".join([f"{k.upper()}: {v}" for k,v in inc.ticket_ids.items()])
            t_type = inc.__class__.__name__.replace("Incident", "").lower()
            rows += f"""
            <tr>
                <td>{inc.id}</td>
                <td>{inc.title}</td>
                <td><span class='badge severity-{inc.severity if inc.severity else "none"}'>{inc.severity.upper() if inc.severity else 'N/A'}</span></td>
                <td>{t_type}</td>
                <td>{inc.assigned_team}</td>
                <td>{inc.timestamp.strftime('%Y-%m-%d %H:%M:%S')}</td>
                <td>{ticket_str}</td>
            </tr>
            """
            
        html_content = f"""<!DOCTYPE html>
<html>
<head>
<title>IT Incident Auto-Triage Report</title>
<style>
    body {{ font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; color: #0f172a; margin: 0; padding: 30px; }}
    .header {{ background-color: #1a365d; color: white; padding: 20px; border-radius: 8px; margin-bottom: 30px; }}
    .header h1 {{ margin: 0 0 10px 0; font-size: 24px; }}
    .header p {{ margin: 0; color: #cbd5e1; font-size: 14px; }}
    
    h2.section-title {{ font-size: 22px; font-weight: bold; margin: 30px 0 15px 0; color: #000; }}
    h2.section-title:first-of-type {{ margin-top: 0; }}
    
    .summary-cards {{ display: flex; gap: 20px; margin-bottom: 30px; flex-wrap: wrap; }}
    .card {{ background: white; padding: 20px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); flex: 1; min-width: 150px; text-align: center; }}
    .card .num {{ font-size: 28px; font-weight: bold; color: #1a365d; margin-bottom: 5px; }}
    .card .label {{ color: #64748b; font-size: 14px; }}
    
    .breakdown-card {{ background: white; padding: 15px 20px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); display: flex; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 20px; }}
    
    .badge {{ padding: 6px 12px; border-radius: 9999px; font-size: 13px; font-weight: 500; display: inline-block; }}
    
    /* Type Badges */
    .badge[class*="type-"] {{ background-color: #f3f4f6; color: #374151; }}
    .badge.type-network {{ background-color: #dbeafe; color: #1e3a8a; }}
    .badge.type-security {{ background-color: #fee2e2; color: #991b1b; }}
    .badge.type-app {{ background-color: #dcfce7; color: #166534; }}
    .badge.type-general {{ background-color: #f3e8ff; color: #6b21a8; }}
    
    /* Severity Badges */
    .badge.severity-critical {{ background-color: #ef4444; color: white; }}
    .badge.severity-high {{ background-color: #f97316; color: white; }}
    .badge.severity-medium {{ background-color: #facc15; color: #422006; }}
    .badge.severity-low {{ background-color: #4ade80; color: #14532d; }}
    .badge.severity-none {{ background-color: #e2e8f0; color: #475569; }}
    
    /* Team Badges */
    .badge.team {{ background-color: #e0f2fe; color: #0c4a6e; }}
    
    table {{ width: 100%; border-collapse: collapse; background: white; box-shadow: 0 1px 3px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; margin-top: 30px; }}
    th, td {{ padding: 12px 15px; text-align: left; border-bottom: 1px solid #e2e8f0; }}
    th {{ background-color: #f8fafc; color: #475569; font-weight: 600; font-size: 14px; text-transform: uppercase; border-bottom: 2px solid #e2e8f0; }}
    tr:last-child td {{ border-bottom: none; }}
</style>
</head>
<body>
    <div class="header">
        <h1>IT Incident Auto-Triage Report</h1>
        <p>Generated: {now} | Total Incidents: {total_incidents}</p>
    </div>
    
    <h2 class="section-title">Summary</h2>
    <div class="summary-cards">
        <div class="card"><div class="num">{total_incidents}</div><div class="label">Total Incidents</div></div>
        <div class="card"><div class="num">{critical_count}</div><div class="label">Critical</div></div>
        <div class="card"><div class="num">{high_count}</div><div class="label">High</div></div>
        <div class="card"><div class="num">{type_counts.get('security', 0)}</div><div class="label">Security Incidents</div></div>
    </div>
    
    <h2 class="section-title">Breakdown by Type</h2>
    <div class="breakdown-card">
        {type_breakdown}
    </div>

    <h2 class="section-title">Breakdown by Severity</h2>
    <div class="breakdown-card">
        {severity_breakdown}
    </div>

    <h2 class="section-title">Breakdown by Team</h2>
    <div class="breakdown-card">
        {team_breakdown}
    </div>

    <h2 class="section-title">All Incidents</h2>
    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Severity</th>
                <th>Type</th>
                <th>Team</th>
                <th>Timestamp</th>
                <th>Tickets</th>
            </tr>
        </thead>
        <tbody>
            {rows}
        </tbody>
    </table>
</body>
</html>"""
        
        with open(output_file, 'w', encoding='utf-8') as f:
            f.write(html_content)
        print(f"Report generated successfully: {output_file}")

    def export_json(self):
        output_file = os.path.join(self.output_dir, 'summary.json')
        # Generator expression for lazy evaluation during list creation (Stretch goal)
        data = list(i.to_dict() for i in self.incidents)
        with open(output_file, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=4)
        print(f"JSON export successful: {output_file}")

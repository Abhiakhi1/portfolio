# Abhijeet Takale — Full-stack engineering portfolio

A static portfolio for full-stack engineering internships, built with HTML, CSS and JavaScript. The project cards and keyboard-accessible detail dialogs cover three featured projects.

| Project | What to explore | Implementation |
| --- | --- | --- |
| TransactX | Per-user IndexedDB queues and idempotent replay after a connection drops. The card reports queue and replay tests. The detail view reports the separate frontend release result. | Select **TransactX architecture** on the site. |
| Nexus | Follow a PagerDuty incident from webhook ingestion through acknowledgement, AI-assisted analysis and remediation recommendations. | [View Nexus code](https://github.com/Abhiakhi1/Hackathon_project) |
| Agentic Multi-Sport Performance Analytics | Explore two-pass video analysis for basketball, football and tennis with historical records and player data. | [View baseline code](https://github.com/Abhiakhi1/Multi-sport-Analysis-baseline) |

Eco-Logic and the industrial cyber-defense research project follow the featured work. The Research section includes the SAR deforestation benchmark and links to publications on IEEE Xplore and SSRN.

## Run locally

Extract the ZIP, then run the following command from the folder containing `index.html`.

```sh
python -m http.server 8000
```

Open [the local portfolio](http://localhost:8000). The site uses Tailwind CSS, Font Awesome and Google Fonts from external services.

## Files

- `index.html` contains the page, project cards, research, credentials and contact links.
- `styles.css` contains the theme, layout and component styles.
- `script.js` handles project filters, detail dialogs, theme switching and other interactions.
- `assets/` contains the résumé PDF, profile photograph and favicon.

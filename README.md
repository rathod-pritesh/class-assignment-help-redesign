# Class Assignment Help Redesign

Week 1 Django project initialization and modular folder setup for the Class Assignment Help platform.

## Tech Stack
- **Backend:** Python 3.x, Django, Django REST Framework (DRF)
- **Frontend:** HTML5, CSS3, JavaScript, Bootstrap 5
- **Database:** SQLite (local development)

## Project Structure
All Django apps live under `web/apps/`, with shared templates and static assets under `web/` and user uploads in `media/` at the project root.

```text
task1/
├── media/                # Folder tracked via .gitkeep; uploads ignored
├── web/
│   ├── apps/
│   │   ├── content/      # Public website pages and home view
│   │   ├── customers/    # Customer accounts
│   │   ├── orders/       # Assignment orders
│   │   ├── admin_web/    # Admin dashboard
│   │   ├── enquiries/    # Contact enquiries
│   │   ├── payments/     # Payment handling
│   │   └── learners/     # Extra scaffolded app (currently unused)
│   ├── config/           # Project settings and root URLs
│   ├── static/           # CSS and JS assets
│   └── templates/        # Shared base.html and app templates
├── manage.py
└── requirements.txt
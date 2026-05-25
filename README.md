# Keva Guest House

A reusable Django hotel website using public listing details for Keva Guest House in Kigali, Rwanda.

## Pages

- Home
- Rooms
- Gallery
- About
- Contact

## Run Locally

```powershell
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Open `http://127.0.0.1:8000/`.

## Deploy To Render

This repo includes `render.yaml`, `build.sh`, `Procfile`, `runtime.txt`, WhiteNoise static handling, and Gunicorn.

On Render, create a new Blueprint or Web Service from the GitHub repo. Render will run:

```bash
./build.sh
gunicorn config.wsgi:application
```

The important production environment variables are already described in `render.yaml`.

## Customize

- Change the business name and contact details in `website/templates/website/base.html`.
- Update page content in `website/templates/website/`.
- Update shared design styles in `website/static/website/css/style.css`.
- Update slider, mobile menu, reveal animation, and demo form behavior in `website/static/website/js/main.js`.
- Replace placeholder image URLs with your own files in `website/static/website/images/` when ready.

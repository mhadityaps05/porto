# Porto Backend

Django backend for managing portfolio projects.

## Setup

1. Create virtual environment:

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:

```bash
pip install django djangorestframework django-cors-headers
```

3. Run migrations:

```bash
python manage.py migrate
```

4. Create superuser (for admin access):

```bash
python manage.py createsuperuser
```

5. Run server:

```bash
python manage.py runserver
```

## Usage

- **Admin Panel**: http://127.0.0.1:8000/admin/ - Login to manage projects
- **API**: http://127.0.0.1:8000/api/projects/ - For Next.js to fetch projects

## Next.js Integration

Update your Next.js project page to fetch from Django API:

```javascript
const fetchProjects = async () => {
  const res = await fetch("http://127.0.0.1:8000/api/projects/")
  const data = await res.json()
  setProjectsData(data)
}
```

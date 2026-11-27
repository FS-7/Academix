#!/bin/bash

./backend/uv run python manage.py runserver &
./frontend/npm run dev &
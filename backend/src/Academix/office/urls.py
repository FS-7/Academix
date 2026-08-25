from django.urls import path
from . import views

urlpatterns = [
    path('dashboard', views.officeDashboardView, name='office_dashboard'),
]

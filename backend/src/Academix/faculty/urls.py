from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='home'),
    
    path('dashboard', views.facultyDashboardView, name='faculty_dashboard'),                     
    
    path('departments/', views.departmentCreateListView, name='department_list'),           #   Create + List
    path('departments/<str:code>', views.departmentDetailView, name='department_details'),  #   Details with Update + Delete
    
    path('professor/', views.professorCreateListView, name='professor_list'),               #   Create + List
    path('professor/<int:id>', views.professorDetailView, name='professor_details'),        #   Details with Update + Delete
    
    path('subjects', views.subjectCreateListView, name='subject_list'),                     #   Create + List
    path('subjects/<str:code>', views.subjectDetailView, name='subject_details'),           #   Details with Update + Delete
    
    path('session', views.sessionCreateListView, name='session_list'),                      #   Create + List
    path('session/<str:id>', views.sessionDetailView, name='session_details'),              #   Details with Update + Delete
]

from django.urls import path
from . import views

urlpatterns = [
    path('students/', views.StudentListView.as_view(), name='list_student'),
    path('students/<str:usn>', views.StudentRetrieveView.as_view(), name='retrieve_student'),

    path('faces/', views.FaceListView.as_view(), name='list_faces'),
    path('faces/<int:pk>', views.FaceRetrieveView.as_view(), name='retrieve_faces'),

    path('professors/', views.ProfessorListView.as_view(), name='list_professors'),
    path('professors/<str:code>', views.ProfessorRetrieveView.as_view(), name='retrieve_professors'),

    path('subjects/', views.SubjectListView.as_view(), name='list_subject'),
    path('subjects/<str:code>', views.SubjectRetrieveView.as_view(), name='retrieve_subject'),
    
    path('departments/', views.DepartmentListView.as_view(), name='list_department'),
    path('departments/<str:code>', views.DepartmentRetrieveView.as_view(), name='retrieve_department'),
    
    path('sessions/', views.SessionListView.as_view(), name='list_session'),
    path('sessions/<int:pk>', views.SessionRetrieveView.as_view(), name='retrieve_session'),
    
    path('attendances/', views.AttendanceListView.as_view(), name='list_attendance'),
    path('attendances/<int:pk>', views.AttendanceRetrieveView.as_view(), name='retrieve_attendance'),

    path('students/<str:usn>/attendance/', views.StudentAttendanceListView.as_view(), name='list_student_attendance'),
    path('students/<str:usn>/attendance/<int:pk>', views.StudentAttendanceRetrieveView.as_view(), name='retrieve_student_attendance'),

    path('assignments/', views.AssignmentListView.as_view(), name='list_assignment'),
    path('assignments/<int:pk>', views.AssignmentRetrieveView.as_view(), name='retrieve_assignment'),

    path('marks/', views.MarkListView.as_view(), name='list_mark'),
    path('marks/<int:pk>', views.MarkRetrieveView.as_view(), name='retrieve_mark'),

    path('office', views.test, name='office'),
]
from django.urls import path
from . import views

urlpatterns = [
    path('', views.studentCreateListView, name='student_list'),                    #   Create + List
    path('<str:usn>', views.studentDetailView, name='student_details'),            #   Details with Update + Delete
    path('dashboard', views.studentDashboardView, name='student_dashboard'),       #   Student Dashboard
    path('academics', views.studentAcademicsView, name='academics_info'),          #   Student Academic Details
    path('face', views.faceCreateDetailView, name='face_details'),                 #   Create, Update, Delete Face Info
    path('attendance', views.attendanceCreateListView, name='attendance_list'),    #   Create + List attendance
]

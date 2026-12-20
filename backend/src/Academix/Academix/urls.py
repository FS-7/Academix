from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    #path('auth/', include("djoser.urls")),
    #path('auth/', include("djoser.urls.authtoken")),
    path('user/', include("user.urls")),
    path('student/', include("student.urls")),
    path('faculty/', include("faculty.urls")),
    path('office/', include("office.urls")),
    path('api/', include("AcademixAPI.urls")),
]

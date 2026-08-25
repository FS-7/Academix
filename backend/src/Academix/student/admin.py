from django.contrib import admin
from .models import Student, Face, Attendance

# Register your models here.
admin.site.register(Student)
admin.register(Student)

admin.site.register(Face)
admin.register(Face)

admin.site.register(Attendance)
admin.register(Attendance)
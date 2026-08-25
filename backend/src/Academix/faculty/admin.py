from django.contrib import admin
from .models import Professor, Subject, Department, Session, Assignment, Mark

# Register your models here.
admin.site.register(Professor)
admin.register(Professor)

admin.site.register(Subject)
admin.register(Subject)

admin.site.register(Department)
admin.register(Department)

admin.site.register(Session)
admin.register(Session)

admin.site.register(Assignment)
admin.register(Assignment)

admin.site.register(Mark)
admin.register(Mark)
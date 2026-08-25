from django.contrib.auth import get_user_model
from django.db import models
from django_mongodb_backend.fields import ArrayField

User = get_user_model()

# Create your models here.
class Student(models.Model):
    usn = models.CharField("USN", max_length=12, primary_key=True)
    user = models.ForeignKey(User, verbose_name="USER", null=False, on_delete=models.RESTRICT)
    department = models.ForeignKey("faculty.Department", verbose_name="DEPARTMENT", null=False, on_delete=models.RESTRICT)
    batch = models.DateField("Batch", null=False, auto_now=False, auto_now_add=False)
    face_enrolled = models.BooleanField("FACE_ENROLLED", null=False, default=False)
    
    def __str__(self):
        return f"{self.usn}: {self.user.first_name} {self.user.last_name}"
       
class Face(models.Model):
    student = models.OneToOneField('student.Student', verbose_name="STUDENT", primary_key=True, null=False, on_delete=models.CASCADE)
    encodings = models.JSONField(verbose_name='ENCODINGS', null=False, blank=False)

class Attendance(models.Model):
    student = models.ForeignKey("student.Student", verbose_name="STUDENT", null=False, on_delete=models.PROTECT)
    session = models.ForeignKey('faculty.Session', verbose_name="SESSION", null=False, on_delete=models.PROTECT)
    date_time = models.DateTimeField("DATE TIME", null=False, auto_now=True, auto_now_add=False)
    
    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["student", "session"],
                name="student_session_candidate_key"
            )
        ]
        
    def __str__(self):
        return f"{self.student.usn} attended {self.session.subject.name} on {self.date_time}"
    
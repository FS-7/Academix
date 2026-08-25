from django.contrib.auth import get_user_model
from django.db import models
from student.models import Student

User = get_user_model()

semester_choices = (
    ("I", "First Semester"),
    ("II", "Second Semester"),
    ("III", "Third Semester"),
    ("IV", "Fourth Semester"),
    ("V", "Fifth Semester"),
    ("VI", "Sixth Semester"),
    ("VII", "Seventh Semester"),
    ("VIII", "Eighth Semester")
)
assignment_choices = (
    ('I', 1),
    ('II', 2)
)
# Create your models here. 

class Professor(models.Model):
    code = models.CharField("CODE", max_length=12, primary_key=True)
    user = models.OneToOneField(User, verbose_name="USER", null=False, on_delete=models.CASCADE)
    
    def __str__(self):
        return f"{self.user.first_name} {self.user.last_name}"
 
class Department(models.Model):
    code = models.CharField("CODE", max_length=10, primary_key=True)
    name = models.CharField("NAME", max_length=50, null=False)
    hod = models.ForeignKey("faculty.Professor", verbose_name="HOD", null=False, on_delete=models.PROTECT)
    
    def __str__(self):
        return self.name
    
class Subject(models.Model):
    code = models.CharField("CODE", max_length=10, primary_key=True)
    department = models.ForeignKey("faculty.Department", verbose_name="DEPARTMENT", null=False, on_delete=models.CASCADE)
    name = models.CharField("NAME", max_length=50, null=False)
    professor = models.ForeignKey("faculty.Professor", verbose_name="PROFESSOR", null=False, on_delete=models.PROTECT)
    
    def __str__(self):
        return self.name
    
class Session(models.Model):
    subject = models.ForeignKey("faculty.Subject", verbose_name="SUBJECT", on_delete=models.PROTECT)
    #   batch = models.DateField("Batch", null=False, auto_now=False, auto_now_add=False)
    date_time = models.DateTimeField("DATE TIME", auto_now=True, auto_now_add=False)
    
    def __str__(self):
        return f"{str(self.date_time.now().isoformat(" ", "minutes"))} {self.subject}"
    
    
class Mark(models.Model):
    student = models.ForeignKey(Student, verbose_name="STUDENT", on_delete=models.PROTECT)
    semester = models.CharField("SEMESTER", max_length=5, choices=semester_choices)
    subject = models.ForeignKey("faculty.Subject", verbose_name="SUBJECT", on_delete=models.PROTECT)
    marks = models.IntegerField("MARKS")
    
    def __str__(self):
        return f"{self.student.usn} has got {self.marks} in {self.subject}"
    
class Assignment(models.Model):
    student = models.ForeignKey(Student, verbose_name="STUDENT", on_delete=models.PROTECT)
    semester = models.CharField("SEMESTER", max_length=50, choices=semester_choices)
    subject = models.ForeignKey("faculty.Subject", verbose_name="SUBJECT", on_delete=models.PROTECT)
    internal_assessment_number = models.CharField("ASSESSMENT NUMBER", max_length=2, choices=assignment_choices)
    assignment_marks = models.IntegerField("ASSIGNMENT MARKS")
    exam_marks = models.IntegerField("MARKS")
    
    def __str__(self):
        return f"{self.student.usn} has got {self.assignment_marks + self.exam_marks} in {self.subject}'s Assessment {self.internal_assessment_number}"

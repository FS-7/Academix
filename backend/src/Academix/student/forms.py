from django import forms
from .models import Student, Attendance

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

class StudentForm(forms.ModelForm):
    class Meta:
        model = Student
        fields = ("usn", "user", "department", "batch")
        
class FaceForm(forms.Form):
    face = forms.ImageField(required=True)
    
class AttendanceForm(forms.ModelForm):
    face = forms.ImageField(required=True)
    class Meta:
        model = Attendance
        fields = ("session",)
from django import forms
from .models import Department, Professor, Subject, Session

class DepartmentForm(forms.ModelForm):
    class Meta:
        model = Department
        fields = ("code" ,"name", "hod")
         
class ProfessorForm(forms.ModelForm):
    class Meta:
        model = Professor
        fields = ("code", "user")
        
class SubjectForm(forms.ModelForm):
    class Meta:
        model = Subject
        fields = ("code", "department", "name", "professor")

class SessionForm(forms.ModelForm):
    class Meta:
        model = Session
        fields = ("subject", )

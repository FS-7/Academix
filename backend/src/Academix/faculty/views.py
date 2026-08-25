from django.shortcuts import render, get_object_or_404
from .models import Professor, Subject, Session, Department
from .forms import ProfessorForm, SubjectForm, SessionForm, DepartmentForm

# Create your views here.
def index(request):
    return render(request, "homepage.html", {})

def facultyDashboardView(request):
    return render(request, "faculty.html", {})

def departmentCreateListView(request):
    if request.user.is_authenticated:
        if request.method == "POST":
            form = DepartmentForm(request.POST)
            if form.is_valid():
                form.save()
        form = DepartmentForm()
    
    departments = Department.objects.all()
    return render(request, "department_create_list.html", {"form": form, "departments": departments})

def departmentDetailView(request, code):
    if request.user.is_authenticated:
        if request.method == "PUT":
            form = DepartmentForm(request.PUT)
            if form.is_valid():
                form.save()
        
        if request.method == "DELETE":
            form = DepartmentForm(request.DELETE)
            if form.is_valid():
                form.save()
        form = DepartmentForm()
                
    department = get_object_or_404(Department, pk=code)    
    return render(request, "department_details.html", {"form": form, "department": department})

def professorCreateListView(request):
    if request.user.is_authenticated:
        if request.method == "POST":
            form = ProfessorForm(request.POST)
            if form.is_valid():
                form.save()
        form = ProfessorForm()
                
    professors = Professor.objects.all()
    return render(request, "professor_create_list.html", {"form": form, "professors": professors})

def professorDetailView(request, id):
    if request.user.is_authenticated:
        if request.method == "PUT":
            form = ProfessorForm(request.PUT)
            if form.is_valid():
                form.save()
        
        if request.method == "DELETE":
            form = ProfessorForm(request.DELETE)
            if form.is_valid():
                form.save()
        form = ProfessorForm()
                
    professor = get_object_or_404(Professor, pk=usn)    
    return render(request, "professor_details.html", {"form": form, "professor": professor})

def subjectCreateListView(request):
    if request.user.is_authenticated:
        if request.method == "POST":
            form = SubjectForm(request.POST)
            if form.is_valid():
                form.save()
        form = SubjectForm()
                
    subjects = Subject.objects.all()
    return render(request, "subject_create_list.html", {"form": form, "subjects": subjects})

def subjectDetailView(request, code):
    if request.user.is_authenticated:
        if request.method == "PUT":
            form = SubjectForm(request.PUT)
            if form.is_valid():
                form.save()
        
        if request.method == "DELETE":
            form = SubjectForm(request.DELETE)
            if form.is_valid():
                form.save()
        form = SubjectForm()
                
    subject = get_object_or_404(Subject, pk=code)    
    return render(request, "subject_details.html", {"form": form, "subject": subject})

def sessionCreateListView(request):
    if request.user.is_authenticated:
        if request.method == "POST":
            form = SessionForm(request.POST)
            if form.is_valid():
                form.save()
            
        form = SessionForm()
        
    sessions = Session.objects.all()
    return render(request, "session_create_list.html", {"form": form, "sessions": sessions})

def sessionDetailView(request, id):
    if request.user.is_authenticated:
        if request.method == "PUT":
            form = SessionForm(request.PUT)
            if form.is_valid():
                form.save()
        
        if request.method == "DELETE":
            form = SessionForm(request.DELETE)
            if form.is_valid():
                form.save()
        form = SessionForm()
                
    session = get_object_or_404(Session, pk=id)    
    return render(request, "session_details.html", {"form": form, "session": session})

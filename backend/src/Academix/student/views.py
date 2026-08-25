from django.shortcuts import render, get_object_or_404
from .models import Student, Attendance
from .forms import StudentForm, FaceForm, AttendanceForm

from faculty.models import Session
from shared.functions import handle_image, compareFaces

# Create your views here.

def studentDashboardView(request):
    return render(request, "student_dashboard.html", {})

def studentAcademicsView(request):
    return render(request, "student_academics.html", {})

def studentCreateListView(request):
    if request.user.is_authenticated:
        if request.method == "POST":
            form = StudentForm(request.POST)
            if form.is_valid():
                form.save()
    form = StudentForm()
                
    students = Student.objects.all()
    return render(request, "student_create_list.html", {"form": form, "students": students})

def studentDetailView(request, usn):
    if request.user.is_authenticated:
        if request.method == "PUT":
            form = StudentForm(request.PUT)
            if form.is_valid():
                form.save()
        
        if request.method == "DELETE":
            form = StudentForm(request.DELETE)
            if form.is_valid():
                form.save()
        form = StudentForm()
                
    student = get_object_or_404(Student, pk=usn.upper())
    return render(request, "student_details.html", {"student": student})

def faceCreateDetailView(request):
    
    if request.user.is_authenticated:
        if request.method == "POST":
            form = FaceForm(request.POST, request.FILES)
            usn = "2AV23CS401"
            
            file = request.FILES["face"]
            encodings = handle_image(file, usn)
            collection.add(ids=[usn], embeddings=encodings)
            student = Student.objects.get(pk=usn)
            student.face_enrolled = True
            student.save()
            
        form = FaceForm()
    
    faces = Student.objects.all()
    return render(request, "face_create_list.html", {"form": form, "faces": faces})

def faceDetailView(request, id):
    if request.user.is_authenticated:
        if request.method == "PUT":
            form = FaceForm(request.PUT)
            if form.is_valid():
                form.save()
        
        if request.method == "DELETE":
            form = FaceForm(request.DELETE)
            if form.is_valid():
                form.save()
        form = FaceForm()
                
    face = get_object_or_404(Student, pk=id)    
    return render(request, "face_details.html", {"form": form, "face": face})

def attendanceCreateListView(request):
    if request.user.is_authenticated:
        if request.method == "POST":
            form = AttendanceForm(request.POST)
            
            session_id = request.POST["session"]
            session = Session.objects.get(pk=session_id)
            
            file = request.FILES["face"]
            usns = compareFaces(file)
            
            for usn in usns:
                student = Student.objects.get(pk=usn)
                Attendance.objects.create(student=student, session=session)
                
        form = AttendanceForm()
                
    attendances = Attendance.objects.all()
    return render(request, "attendance_create_list.html", {"form": form, "attendances": attendances})

def attendanceDetailView(request, id):
    if request.user.is_authenticated:
        if request.method == "PUT":
            form = AttendanceForm(request.PUT)
            if form.is_valid():
                form.save()
        
        if request.method == "DELETE":
            form = AttendanceForm(request.DELETE)
            if form.is_valid():
                form.save()
        form = AttendanceForm()
                
    attendance = get_object_or_404(Attendance, pk=id)    
    return render(request, "attendance_details.html", {"form": form, "attendance": attendance})

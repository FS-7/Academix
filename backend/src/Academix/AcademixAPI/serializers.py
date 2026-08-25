from rest_framework.serializers import ModelSerializer
from django.contrib.auth import get_user_model
from djoser.serializers import UserCreateSerializer

from student.models import Student, Face, Attendance
from faculty.models import Professor, Subject, Department, Session, Assignment, Mark

User = get_user_model()

class CustomUserCreateSerializer(UserCreateSerializer):
    class Meta(UserCreateSerializer.Meta):
        model = User
        fields = ('first_name', 'last_name', 'phone_number', 'email', 'password')
        REQUIRED_FIELDS = ('first_name', 'last_name')

class CustomUserSerializer(UserCreateSerializer):
    class Meta(UserCreateSerializer.Meta):
        model = User
        fields = ('first_name', 'last_name', 'phone_number', 'email', 'password')
        REQUIRED_FIELDS = ('first_name', 'last_name')

class StudentSerializer(ModelSerializer):
    class Meta:
        model = Student
        fields = ('usn', 'user', 'department', 'batch', 'face_enrolled')

class FaceSerializer(ModelSerializer):
    class Meta:
        model = Face
        fields = ('student', 'encodings')

class ProfessorSerializer(ModelSerializer):
    class Meta:
        model = Professor
        fields = ('code', 'user')

class SubjectSerializer(ModelSerializer):
    class Meta:
        model = Subject
        fields = ('code', 'name', 'professor', 'department')

class DepartmentSerializer(ModelSerializer):
    class Meta:
        model = Department
        fields = ('code', 'name', 'hod')

class SessionSerializer(ModelSerializer):
    class Meta:
        model = Session
        fields = ('id', 'subject', 'date_time')

class AttendanceSerializer(ModelSerializer):
    class Meta:
        model = Attendance
        fields = ('id', 'student', 'session', 'date_time')
        read_only_fields = ('student',)

class AssignmentSerializer(ModelSerializer):
    class Meta:
        model = Assignment
        fields = ('student', 'semester', 'subject', 'assignment_number', 'marks')

class MarkSerializer(ModelSerializer):
    class Meta:
        model = Mark
        fields = ('student', 'semester', 'subject', 'marks')
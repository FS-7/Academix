from rest_framework.permissions import AllowAny
from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.response import Response
from rest_framework import generics, views

from shared.functions import compareFaces, handle_image
from student.models import Student, Face, Attendance
from faculty.models import Professor, Subject, Department, Session, Assignment, Mark
from .serializers import StudentSerializer, FaceSerializer, ProfessorSerializer, DepartmentSerializer, SubjectSerializer, SessionSerializer, AttendanceSerializer, AssignmentSerializer, MarkSerializer
from .permissions import IsStudent, IsProfessor, IsHOD, IsOfficeStaff, IsPrincipal

User = get_user_model()

# Create your views here.
def test(request):
    return Response('', status.HTTP_200_OK)

class StudentListView(generics.ListCreateAPIView):
    serializer_class = StudentSerializer

    def get_queryset(self):
        filters = self.kwargs
        queryset = Student.objects.all()
        return queryset

    def get_permissions(self):
        if self.request.method == 'GET':
            return [permission() for permission in [IsStudent | IsProfessor | IsHOD | IsOfficeStaff | IsPrincipal]]
        if self.request.method == 'POST':
            return [permission() for permission in [IsHOD | IsPrincipal]]
    
class StudentRetrieveView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = StudentSerializer
    lookup_field = 'usn'

    def get_queryset(self):
        filters = self.kwargs
        queryset = Student.objects.all()
        return queryset

    def get_permissions(self):
        if self.request.method == 'GET':
            return [permission() for permission in [IsStudent | IsProfessor | IsHOD | IsOfficeStaff | IsPrincipal]]
        if self.request.method == 'PUT':
            return [permission() for permission in [IsHOD | IsPrincipal]]
        if self.request.method == 'PATCH':
            return [permission() for permission in [IsHOD | IsPrincipal]]
        if self.request.method == 'DELETE':
            return [permission() for permission in [IsHOD | IsPrincipal]]

class FaceListView(views.APIView):
    def get(self, request):
        filters = self.kwargs
        queryset = Face.objects.all().values('student')
        #serialized_item = FaceSerializer(queryset, many=True)
        return Response({'data': queryset}, status.HTTP_200_OK)

    def post(self, request):
        if request.user.is_authenticated:
            user = request.user
            student = Student.objects.get(user=user)

            file = request.FILES["face"]
            encodings = handle_image(file, student.usn)
            
            face = Face(student=student, encodings={'encodings': list(encodings)})
            face.save()

            serailized_item = FaceSerializer(face)
            return Response({'data': serailized_item.data}, status.HTTP_200_OK)
        return Response('Unauthorized', status.HTTP_401_UNAUTHORIZED)

    def get_permissions(self):
        if self.request.method == 'GET':
            return [permission() for permission in [IsHOD | IsPrincipal]]
        return [permission() for permission in [IsStudent]]

class FaceRetrieveView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = FaceSerializer

    def get_queryset(self):
        queryset = Face.objects.all()
        return queryset
    
    def get_permissions(self):
        return [permission() for permission in [IsStudent]]

class ProfessorListView(generics.ListCreateAPIView):
    serializer_class = ProfessorSerializer

    def get_queryset(self):
        filters = self.kwargs
        queryset = Professor.objects.all()
        return queryset
    
    def get_permissions(self):
        if self.request.method == 'GET':
            return [permission() for permission in [AllowAny]]
        if self.request.method == 'POST':
            return [permission() for permission in [IsHOD | IsPrincipal]]

class ProfessorRetrieveView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = ProfessorSerializer
    lookup_field = 'code'

    def get_queryset(self):
        filters = self.kwargs
        queryset = Professor.objects.all()
        return queryset

    def get_permissions(self):
        if self.request.method == 'GET':
            return [permission() for permission in [AllowAny]]
        if self.request.method == 'PUT':
            return [permission() for permission in [IsHOD | IsPrincipal]]
        if self.request.method == 'PATCH':
            return [permission() for permission in [IsHOD | IsPrincipal]]
        if self.request.method == 'DELETE':
            return [permission() for permission in [IsHOD | IsPrincipal]]

class DepartmentListView(generics.ListCreateAPIView):
    serializer_class = DepartmentSerializer
    
    def get_queryset(self):
        queryset = Department.objects.all()
        return queryset

    def get_permissions(self):
        if self.request.method == 'GET':
            return [permission() for permission in [AllowAny]]
        if self.request.method == 'POST':
            return [permission() for permission in [IsPrincipal]]

class DepartmentRetrieveView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = DepartmentSerializer
    lookup_field = 'code'

    def get_queryset(self):
        queryset = Department.objects.all()
        return queryset

    def get_permissions(self):
        if self.request.method == 'GET':
            return [permission() for permission in []]
        if self.request.method in ['PUT', 'PATCH', 'DELETE']:
            return [permission() for permission in [IsPrincipal]]

class SubjectListView(generics.ListCreateAPIView):
    serializer_class = SubjectSerializer

    def get_queryset(self):
        queryset = Subject.objects.all()
        return queryset

    def get_permissions(self):
        if self.request.method == 'GET':
            return [permission() for permission in [AllowAny]]
        if self.request.method == 'POST':
            return [permission() for permission in [IsHOD | IsPrincipal]]

class SubjectRetrieveView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = SubjectSerializer
    lookup_field = 'code'

    def get_queryset(self):
        queryset = Subject.objects.all()
        return queryset

    def get_permissions(self):
        if self.request.method == 'GET':
            return [permission() for permission in [AllowAny]]
        if self.request.method in ['PUT', 'PATCH', 'DELETE']:
            return [permission() for permission in [IsHOD | IsPrincipal]]

class SessionListView(generics.ListCreateAPIView):
    serializer_class = SessionSerializer

    def get_queryset(self):
        queryset = Session.objects.all()
        return queryset

    def get_permissions(self):
        if self.request.method == 'GET':
            return [permission() for permission in [IsStudent | IsProfessor | IsHOD | IsPrincipal]]
        if self.request.method == 'POST':
            return [permission() for permission in [IsProfessor | IsHOD | IsPrincipal]]

class SessionRetrieveView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = SessionSerializer

    def get_queryset(self):
        queryset = Session.objects.all()
        return queryset

    def get_permissions(self):
        if self.request.method == 'GET':
            return [permission() for permission in [IsStudent | IsProfessor | IsHOD | IsPrincipal]]
        if self.request.method in ['PUT', 'PATCH', 'DELETE']:
            return [permission() for permission in [IsProfessor | IsHOD | IsPrincipal]]

class AttendanceListView(views.APIView):
    def get(self, request):
        attendances = Attendance.objects.all()
        serialized_item = AttendanceSerializer(attendances, many=True)
        return Response({'data': serialized_item.data}, status.HTTP_200_OK)

    def post(self, request):    
        session_id = request.POST["session"]
        session = Session.objects.get(pk=session_id)
        
        file = request.FILES["face"]
        usns = compareFaces(file)
        
        for usn in usns:
            student = Student.objects.get(pk=usn)
            Attendance.objects.create(student=student, session=session)
        
        return Response({'data': f'{usns} has attended'}, status.HTTP_200_OK)
        
    def get_permissions(self):
        if self.request.method == 'GET':
            return [permission() for permission in [IsStudent | IsProfessor | IsHOD | IsPrincipal]]
        if self.request.method == 'POST':
            return [permission() for permission in [IsPrincipal]]

class AttendanceRetrieveView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = AttendanceSerializer
        
    def get_queryset(self):
        queryset = Attendance.objects.all()
        return queryset

    def get_permissions(self):
        if self.request.method == 'GET':
            return [permission() for permission in [IsStudent | IsProfessor | IsHOD | IsPrincipal]]
        if self.request.method in ['PUT', 'PATCH', 'DELETE']:
            return [permission() for permission in [IsProfessor | IsHOD | IsPrincipal]]

class StudentAttendanceListView(generics.ListAPIView):
    serializer_class = AttendanceSerializer

    def get_queryset(self):
        usn = self.kwargs.get('usn')
        queryset = Attendance.objects.filter(student=usn)
        return queryset

    def get_permissions(self):
        if self.request.method == 'GET':
            return [permission() for permission in [IsStudent | IsProfessor | IsHOD | IsPrincipal]]
        if self.request.method == 'POST':
            return [permission() for permission in [IsProfessor | IsHOD | IsPrincipal]]

class StudentAttendanceRetrieveView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = AttendanceSerializer

    def get_queryset(self):
        usn = self.kwargs.get('usn')
        queryset = Attendance.objects.filter(student=usn)
        return queryset

    def get_permissions(self):
        if self.request.method == 'GET':
            return [permission() for permission in [IsStudent | IsProfessor | IsHOD | IsPrincipal]]
        if self.request.method in ['PUT', 'PATCH', 'DELETE']:
            return [permission() for permission in [IsProfessor | IsHOD | IsPrincipal]]

class AssignmentListView(generics.ListCreateAPIView):
    serializer_class = AssignmentSerializer

    def get_queryset(self):
        queryset = Assignment.objects.all()
        return queryset
        
    def get_permissions(self):
        if self.request.method == 'GET':
            return [permission() for permission in [IsStudent | IsProfessor | IsHOD | IsPrincipal]]
        if self.request.method == 'POST':
            return [permission() for permission in [IsProfessor | IsHOD | IsPrincipal]]

class AssignmentRetrieveView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = AssignmentSerializer

    def get_queryset(self):
        queryset = Assignment.objects.all()
        return queryset
        
    def get_permissions(self):
        if self.request.method == 'GET':
            return [permission() for permission in [IsStudent | IsProfessor | IsHOD | IsPrincipal]]
        if self.request.method in ['PUT', 'PATCH', 'DELETE']:
            return [permission() for permission in [IsProfessor | IsHOD | IsPrincipal]]

class MarkListView(generics.ListCreateAPIView):
    serializer_class = MarkSerializer

    def get_queryset(self):
        queryset = Mark.objects.all()
        return queryset
        
    def get_permissions(self):
        if self.request.method == 'GET':
            return [permission() for permission in [IsStudent | IsProfessor | IsHOD | IsPrincipal]]
        if self.request.method == 'POST':
            return [permission() for permission in [IsProfessor | IsHOD | IsPrincipal]]

class MarkRetrieveView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = MarkSerializer
    
    def get_queryset(self):
        queryset = Mark.objects.all()
        return queryset

    def get_permissions(self):
        if self.request.method == 'GET':
            return [permission() for permission in [IsStudent | IsProfessor | IsHOD | IsPrincipal]]
        if self.request.method in ['PUT', 'PATCH', 'DELETE']:
            return [permission() for permission in [IsProfessor | IsHOD | IsPrincipal]]

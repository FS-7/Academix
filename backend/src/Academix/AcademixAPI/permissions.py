from rest_framework.permissions import BasePermission

class IsPrincipal(BasePermission):
    def has_permission(self, request, view):
        return (request.user and request.user.is_authenticated and request.user.groups.filter(name='principal').exists())

class IsOfficeStaff(BasePermission):
    def has_permission(self, request, view):
        return (request.user and request.user.is_authenticated and request.user.groups.filter(name='office_staff').exists())

class IsHOD(BasePermission):
    def has_permission(self, request, view):
        return (request.user and request.user.is_authenticated and request.user.groups.filter(name='head_of_department').exists())
        
class IsProfessor(BasePermission):
    def has_permission(self, request, view):
        return (request.user and request.user.is_authenticated and request.user.groups.filter(name='professor').exists())
        
class IsStudent(BasePermission):
    def has_permission(self, request, view):
        print(request.user.groups.filter(name='student').exists())
        return (request.user and request.user.is_authenticated and request.user.groups.filter(name='student').exists())
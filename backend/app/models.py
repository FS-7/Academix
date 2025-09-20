
class User:
    def __init__(self, name, phone, email)
    self.__id = 0
    self.__name = name
    self.__phone = phone
    self.__email = email

    def serialize(self):
        return [self.__name, self.__phone, self.__email]

    def CreateTable(self):
        return "CREATE TABLE USERS( INT ID PRIMARY KEY AUTO_INCREMENT, VARCHAR(32) NAME, VARCHAR(256) EMAIL, VARCHAR(10) PHONE );"
    
    def DestroyTable(self):
        return "DROP TABLE USERS;"

    def InsertSQL(self):
        return ("INSERT INTO USERS VALUES({}, {}, {});", self.__name, self.__phone, self.__email)

    def SelectSQL(self):
        return ("SELECT * FROM USERS WHERE ID={};", self.__id)

    def UpdateSQL(self):
        return ""
    
    def DeleteSQL(self):
        return ("DELETE FROM TABLE WHERE ID={};", self.__id)

class Students:
    def __init__(self, usn, id, year):
        self.__usn = usn
        self.__id = id
        self.__year = year

class Teachers:
    def __init__(self, id, subject):
        self.__id = id
        self.__subject = subject

class Subjects:
    def __init__(self, code, name):
        self.__code = code,
        self.__name = name,

class Departments:
    def __init__(self, code, name):
        self.__id = 0
        self.__code = code
        self.__name = name

class Attendance:
    def __init__(self, student, teacher, subject, datetime, lat, lon, attendance ):
        self.__id = 0
        self.__student = student
        self.__teacher = teacher
        self.__subject = subject
        self.__datetime = datetime
        self.__lat = lat
        self.__lon = lon
        self.__attendance = attendance
    
class Roles:
    def __init__(self, name):
        self.__id = 0
        self.__name = name
        
class Permissions:
    def __init__(self, name):
        self.__id = 0
        self.__name = name
        
class RoleAndPermission:
    def __init__(self, role, permission):
        self.__id = 0
        self.__role = role
        self.__permission = permission

class UserAndRole:
    def __init__(self, user, role):
        self.__id = 0
        self.__user = user
        self.__role = role
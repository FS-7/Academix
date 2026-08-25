from django.conf import settings
import os
import numpy as np
import face_recognition as fr

from student.models import Face

def handle_image(img, usn):
        if not os.path.exists(settings.FACES_PATH):
            os.makedirs(settings.FACES_PATH)
            
        with open(f"{settings.FACES_PATH}{usn}.png", "wb+") as file:
            for chunk in img.chunks():
                file.write(chunk)
                    
        image = fr.load_image_file(img, mode='RGB')
        encodings = fr.face_encodings(image, model='large')
        if len(encodings) == 1:
            return encodings[0]
        
        return []

def compareFaces(new_file):
    students = []
    
    data = Face.objects.all().values_list()
    image = fr.load_image_file(new_file, mode='RGB')
    
    for id, encoding in data:
        for face_encoding in fr.face_encodings(image, model='large'):
            out = fr.compare_faces([face_encoding], np.array(encoding['encodings']))
            if out[0]:
                students.append(id)
    return students


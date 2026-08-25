

class DatabaseRouter():
    def allow_read(self, model, **kwargs):
        print(model)
        if model._meta.model_name.lower() in ['face']:
            return 'face_encodings'
        return 'default'

    def allow_write(self, model, **kwargs):
        print(model)
        
        if model._meta.model_name.lower() in ['face']:
            return 'face_encodings'
        return 'default'

    def allow_relation(self, obj1, obj2, **kwargs):
        ...

    def allow_migrate(self, db, app_label, model_name=None, **kwargs):
        #print(db, app_label, model_name)
        if model_name in ['face']:
            return db == 'face_encodings'
        return db == 'default'
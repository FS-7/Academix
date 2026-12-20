from django.contrib.auth.base_user import BaseUserManager

class UserManager(BaseUserManager):
    use_in_migrations = True
    
    def get_by_natural_key(self, email):
        return self.get(email__iexact=email)

    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError('Users must have an email address')

        if not extra_fields.get('first_name'):
            raise ValueError('Users must have a first name')

        if not extra_fields.get('last_name'):
            raise ValueError('Users must have a last name')

        if not extra_fields.get('phone_number'):
            raise ValueError('Users add their phone number')

        user = self.model(
            email=self.normalize_email(email),
            **extra_fields
        )

        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        extra_fields.setdefault("is_active", True)
        
        return self.create_user(
            email=self.normalize_email(email),
            password=password,
            **extra_fields
        )

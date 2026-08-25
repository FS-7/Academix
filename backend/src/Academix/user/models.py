# from django.contrib.auth.base_user import BaseUserManager
from django.contrib.auth.models import AbstractUser, BaseUserManager
from django.db import models

# Create your models here.

class UserManager(BaseUserManager):
    def create_user(self, email, first_name, last_name, password=None):
        if not email:
            raise ValueError('Users must have an email address')
        if not first_name:
            raise ValueError('Users must have a first name')
        if not last_name:
            raise ValueError('Users must have a last name')

        user = self.model(
            email=self.normalize_email(email),
        )

        user.first_name(first_name)
        user.last_name(last_name)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, first_name, last_name, password=None):
        user = self.create_user(
            email=self.normalize_email(email),
        )
        user.first_name(first_name)
        user.last_name(last_name)
        user.is_admin = True
        user.save(using=self._db)
        return user

class User(AbstractUser):
    username = models.CharField('USERNAME', null=True)
    first_name = models.CharField("FIRST NAME", max_length=50)
    last_name = models.CharField("LAST NAME", max_length=50)
    email = models.EmailField("EMAIL", unique=True)
    phone_number = models.CharField(max_length=10, null=False)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ('first_name', 'last_name', 'phone_number')

    objects = UserManager

    def __str__(self):
        return f'{self.email}'
from django.contrib.auth.models import AbstractUser
from django.db import models
from .managers import UserManager

# Create your models here.

class User(AbstractUser):
    first_name = models.CharField("FIRST NAME", max_length=50)
    last_name = models.CharField("LAST NAME", max_length=50)
    email = models.EmailField("EMAIL", unique=True)
    phone_number = models.CharField(max_length=10, null=False)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ('first_name', 'last_name', 'phone_number')

    objects = UserManager()

    def __str__(self):
        return f'{self.email}'
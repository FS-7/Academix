from django.db import models

# Create your models here.
class Announcements(models.Model):
    announcement_type = models.CharField(max_length=20, null=False)
    announcement_description = models.CharField(max_length=200, null=False)
    announcement_subject = models.CharField(max_length=20, null=False)
    announcement_source = models.CharField(max_length=256, null=True)
    announcement_date = models.DateField(auto_now=True, null=False)

class FeePaid(models.Model):
    student = models.ForeignKey('student.Student', on_delete=models.PROTECT)
    total_fees = models.IntegerField()
    paid_fees = models.IntegerField()
    remaining_fees = models.IntegerField()

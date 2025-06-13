from django.db import models
from django.utils import timezone
import datetime

class EmailVerification(models.Model):
    email = models.EmailField(unique=True)
    code = models.CharField(max_length=6) # Assuming a 4 or 6 digit code
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()

    def save(self, *args, **kwargs):
        if not self.id: # Only set expires_at on creation
            self.expires_at = timezone.now() + datetime.timedelta(minutes=10) # Code expires in 10 minutes
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Verification for {self.email} - Code: {self.code}"

# Create your models here.

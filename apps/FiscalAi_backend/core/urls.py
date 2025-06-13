from django.urls import path
from .views import HelloWorldView, RegisterView

urlpatterns = [
    path('hello/', HelloWorldView.as_view(), name='hello-world'),
    path('register/', RegisterView.as_view(), name='register'),
]

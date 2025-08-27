from django.urls import path
from .views import (
    HelloWorldView, 
    RegisterUserWithCodeView, 
    RequestEmailVerificationView
)

urlpatterns = [
    path('hello/', HelloWorldView.as_view(), name='hello-world'),
    path('register/', RegisterUserWithCodeView.as_view(), name='register'),
    path(
        'request-email-verification/', 
        RequestEmailVerificationView.as_view(), 
        name='request-email-verification'
    ),
]

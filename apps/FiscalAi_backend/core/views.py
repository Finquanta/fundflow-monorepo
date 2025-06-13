from rest_framework import generics, permissions
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .serializers import (
    EmailVerificationRequestSerializer,
    UserRegistrationWithCodeSerializer,
    UserSerializer
)
from django.contrib.auth.models import User
from .models import EmailVerification
from django.utils import timezone
import random
import string

class RequestEmailVerificationView(generics.GenericAPIView):
    permission_classes = (permissions.AllowAny,)
    serializer_class = EmailVerificationRequestSerializer

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data['email']
            
            # Check if an active user already exists with this email
            if User.objects.filter(email=email, is_active=True).exists():
                return Response(
                    {"error": "An active user with this email already exists. Please login."},
                    status=status.HTTP_400_BAD_REQUEST
                )

            # Generate a 4-digit code
            code = ''.join(random.choices(string.digits, k=4))
            
            # Delete any existing codes for this email to prevent multiple active codes
            EmailVerification.objects.filter(email=email).delete()
            
            # Create new verification entry
            verification_entry = EmailVerification.objects.create(email=email, code=code)
            
            # For now, return the code in the response. In production, send via email.
            print(f"Verification code for {email}: {code}") # Log for server console
            return Response(
                {"message": "Verification code sent (check console).", "verification_code": code}, # Remove code from response in prod
                status=status.HTTP_200_OK
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class RegisterUserWithCodeView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (permissions.AllowAny,)
    serializer_class = UserRegistrationWithCodeSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            # Optionally, log the user in immediately by generating tokens
            # from rest_framework_simplejwt.tokens import RefreshToken
            # refresh = RefreshToken.for_user(user)
            # tokens = {
            #     'refresh': str(refresh),
            #     'access': str(refresh.access_token),
            # }
            return Response({
                "message": "User registered successfully.",
                "user": UserSerializer(user, context=self.get_serializer_context()).data,
                # "tokens": tokens # if auto-login
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class HelloWorldView(APIView):
    permission_classes = [permissions.IsAuthenticated] # Protect this view
    def get(self, request):
        user_serializer = UserSerializer(request.user)
        return Response({
            "message": f"Hello, {request.user.username}! This is FIscalAI.",
            "user": user_serializer.data
        })

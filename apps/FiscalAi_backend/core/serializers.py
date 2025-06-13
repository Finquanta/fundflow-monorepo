from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.utils import timezone
from rest_framework import serializers
from .models import EmailVerification

class EmailVerificationRequestSerializer(serializers.Serializer):
    email = serializers.EmailField(required=True)

    def validate_email(self, value):
        # Check if a user with this email already exists and is active
        if User.objects.filter(email=value, is_active=True).exists():
            raise serializers.ValidationError("A user with this email already exists.")
        return value

class UserRegistrationWithCodeSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, validators=[validate_password])
    password2 = serializers.CharField(write_only=True, required=True, label="Confirm password")
    verification_code = serializers.CharField(write_only=True, required=True, max_length=6)
    email = serializers.EmailField(required=True) # Ensure email is part of the payload

    class Meta:
        model = User
        fields = ('username', 'email', 'password', 'password2', 'verification_code', 'first_name', 'last_name')
        extra_kwargs = {
            'first_name': {'required': False},
            'last_name': {'required': False},
        }

    def validate_email(self, value):
        # Check if a user with this email already exists and is active
        # This validation might be redundant if the verification step handles new vs existing emails well
        # For now, keeping it simple: if we reach here, we assume verification was for this email.
        if User.objects.filter(email=value, is_active=True).exists():
            raise serializers.ValidationError("A user with this email already exists and is active.")
        return value
        
    def validate_username(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError("A user with this username already exists.")
        return value

    def validate(self, attrs):
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({"password": "Password fields didn't match."})
        
        email = attrs.get('email')
        code = attrs.get('verification_code')

        try:
            verification_entry = EmailVerification.objects.get(email=email, code=code)
            if verification_entry.expires_at < timezone.now():
                raise serializers.ValidationError({"verification_code": "Verification code has expired."})
        except EmailVerification.DoesNotExist:
            raise serializers.ValidationError({"verification_code": "Invalid verification code or email."})
        
        # Code is valid, can be deleted after user creation
        attrs['verification_entry'] = verification_entry # Pass for deletion in create
        return attrs

    def create(self, validated_data):
        verification_entry = validated_data.pop('verification_entry')

        user = User.objects.create(
            username=validated_data['username'],
            email=validated_data['email'],
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', ''),
            is_active=True # Activate user upon successful registration with code
        )
        user.set_password(validated_data['password'])
        user.save()
        
        verification_entry.delete() # Clean up verification code
        return user

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'first_name', 'last_name', 'is_active')
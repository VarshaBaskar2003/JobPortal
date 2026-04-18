from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth.models import User

from .models import Application, Job

from .serializers import ApplicationSerializer, JobSerializer, RegisterSerializer, ApplicationDetailSerializer

@api_view(['GET'])
def hello_api(request):
    return Response({"message":"Hello from Django API"})

@api_view(['POST'])
def register_user(request):
    data = request.data.copy()
    email = data.get('email')
    username = data.get('username')

    if not email:
        return Response({"message": "Email is required"}, status=status.HTTP_400_BAD_REQUEST)
        
    if not username:
        return Response({"message": "Username is required"}, status=status.HTTP_400_BAD_REQUEST)

    if User.objects.filter(username=username).exists():
        return Response({"message": "Username already taken"}, status=status.HTTP_400_BAD_REQUEST)

    if User.objects.filter(email=email).exists():
        return Response({"message": "Email already registered"}, status=status.HTTP_400_BAD_REQUEST)

    serializer = RegisterSerializer(data=data)   
    if serializer.is_valid():
        serializer.save() #saves user
        return Response({"message":"User Registered Successfully!"}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def basic_login(request):
    username = request.data.get('username')
    password = request.data.get('password')

    try:
        from django.db.models import Q
        user = User.objects.get(Q(username=username) | Q(email=username), password=password)
        return Response({ "user_id": user.id, "username": user.username, "is_superuser": user.is_superuser, "message": "Login successful"}, status=status.HTTP_200_OK)
    except User.DoesNotExist:
        return Response({'message':"Invalid Credentials"}, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'POST'])
def job_list(request):
    if request.method == 'GET':
        jobs = Job.objects.all().order_by('-posted_on')
        serializer = JobSerializer(jobs, many=True)
        return Response(serializer.data)
    elif request.method == 'POST':
        created_by_id = request.data.get("created_by")
        try:
            creator = User.objects.get(id=created_by_id)
            if not creator.is_superuser:
                return Response({"message": "Only superuser can post jobs"}, status=status.HTTP_403_FORBIDDEN)
        except User.DoesNotExist:
            return Response({"message": "User not found"}, status=status.HTTP_400_BAD_REQUEST)

        serializer = JobSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(created_by_id=created_by_id)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def job_detail(request, job_id):
    try:
        job = Job.objects.get(id=job_id)
        serializer = JobSerializer(job)
        return Response(serializer.data, status=status.HTTP_200_OK)
    except Job.DoesNotExist:
        return Response({"message": "Job not found"}, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def apply_job(request):
    serializer = ApplicationSerializer(data=request.data)
    job_id = request.data.get("job")
    applicant_id = request.data.get("applicant")
    # check application exists
    if Application.objects.filter(job_id=job_id, applicant_id=applicant_id).exists():
        return Response({"message":"You already have applied!"}, status=status.HTTP_400_BAD_REQUEST)
    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Application Submitted"}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def my_applications(request, user_id):
    applications = Application.objects.filter(applicant_id=user_id).order_by('-applied_on')
    serializer = ApplicationDetailSerializer(applications, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def job_applications(request, job_id):
    applications = Application.objects.filter(job_id=job_id).order_by('-applied_on')
    serializer = ApplicationDetailSerializer(applications, many=True)
    return Response(serializer.data)

@api_view(['PATCH'])
def update_application_status(request, app_id):
    user_id = request.data.get('user_id')
    try:
        user = User.objects.get(id=user_id)
        if not user.is_superuser:
            return Response({"message": "Only superuser can manage applications"}, status=status.HTTP_403_FORBIDDEN)
    except User.DoesNotExist:
        return Response({"message": "User not found or superuser rights required"}, status=status.HTTP_403_FORBIDDEN)

    try:
        application = Application.objects.get(id=app_id)
    except Application.DoesNotExist:
        return Response({"message": "Application not found"}, status=status.HTTP_404_NOT_FOUND)
    
    status_val = request.data.get('status')
    if status_val:
        application.status = status_val
        application.save()
        return Response({"message": f"Status updated to {status_val}"}, status=status.HTTP_200_OK)
    return Response({"message": "Status not provided"}, status=status.HTTP_400_BAD_REQUEST)
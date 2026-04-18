"""
URL configuration for backend project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from .views import hello_api, job_list, job_detail, register_user, basic_login, apply_job, my_applications, job_applications, update_application_status
from django.urls import path

urlpatterns = [
   path('hello/', hello_api),
   path('register/', register_user),
   path('login/', basic_login),
   path('jobs/', job_list),
   path('jobs/<int:job_id>/detail/', job_detail),
   path('apply/', apply_job),
   path('my-applications/<int:user_id>/', my_applications),
   path('jobs/<int:job_id>/applications/', job_applications),
   path('applications/<int:app_id>/status/', update_application_status)
]
 
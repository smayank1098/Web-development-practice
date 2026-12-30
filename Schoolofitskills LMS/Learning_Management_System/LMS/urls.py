from django.urls import path
from . import views

urlpatterns = [
    path('LMS/', views.LMS, name='LMS'),
]
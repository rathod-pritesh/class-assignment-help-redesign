from django.shortcuts import render
from django.http import HttpResponse
# Create your views here.

def index(request):
    return HttpResponse("Customers placeholder")

def login_view(request):
    return render(
        request,
        "customers/auth_placeholder.html",
        {
            "page_title": "Log in",
            "heading": "Customer Log in",
            "description": "Account sign-in will be enabled in a later week.",
            "alternate_label": "Create an account",
            "alternate_url_name": "customers:register",
        },
    )
    
def register_view(request):
    return render(
        request,
        "customers/auth_placeholder.html",
        {
            "page_title": "Register",
            "heading": "Create a customer account",
            "description": "Registration and profile setup will be implemented in a later week.",
            "alternate_label": "Log in instead",
            "alternate_url_name": "customers:login",
        },
    )
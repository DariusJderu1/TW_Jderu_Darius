from django.urls import path
from . import views

# lista rutelor aplicatiei
urlpatterns = [
    # cand calea aleasa este goala, django executa functia home
    path("", views.home, name="home"), 
]

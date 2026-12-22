from django.urls import path
from . import views

# lista rutelor aplicatiei
urlpatterns = [
    # cand calea aleasa este goala, django executa functia loadingscreen
    path("", views.loadingscreen, name="loadingscreen"),
    path("login/", views.login, name="login"),
    path("home/", views.home, name="home"),
    path("register/", views.register, name="register"),
    path("chatbot/", views.chatbot, name="chatbot"),
    path("universities/", views.universities, name="universities"),
    path("galerie/", views.galerie, name="galerie"),
    path("rickmorty/", views.rickmorty, name="rickmorty"),
    path('submit-review/', views.submit_review, name='submit_review'),
    path('update-review/<int:review_id>/', views.update_review, name='update_review'),
    path('delete-review/<int:review_id>/', views.delete_review, name='delete_review'),
    path('post/<int:post_id>/', views.post_detail, name='post_detail'),
]

from django.shortcuts import render, HttpResponse

# Create your views here.

# request - obiectul prin care Django transmite informatii despre cerere (adresa curenta, metoda HTTP, datele trimise)
def home(request):
    # return HttpResponse("hello world") raspunsul http trimis browserului
    return render(request, "HTML/home.html")


def loadingscreen(request):
    # construieste un raspuns HTTP care contine html ul ala.
    return render(request, "HTML/loading.html") 


def login(request):
    return render(request, "HTML/login.html")


def register(request):
    return render(request, "HTML/register.html")


def chatbot(request):
    return render(request, "HTML/chatbot.html")


def universities(request):
    return render(request, "HTML/universities.html")


def galerie(request):
    return render(request, "HTML/galerie.html")


def rickmorty(request):
    return render(request, "HTML/rickmorty.html")

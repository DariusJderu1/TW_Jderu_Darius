from django.shortcuts import render, HttpResponse

# Create your views here.

# request - obiectul prin care Django transmite informatii despre cerere (adresa curenta, metoda HTTP, datele trimise)
def home(request):
    return HttpResponse("hello world") # raspunsul http trimis browserului

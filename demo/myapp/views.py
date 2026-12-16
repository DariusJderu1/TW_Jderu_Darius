from django.shortcuts import render, HttpResponse, redirect
from .models import Review
from .forms import ReviewForm

# Create your views here.

# request - obiectul prin care Django transmite informatii despre cerere (adresa curenta, metoda HTTP, datele trimise)
def home(request):
    # return HttpResponse("hello world") raspunsul http trimis browserului
    reviews = Review.objects.all().order_by('-date')
    return render(request, "HTML/home.html", {'reviews': reviews})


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


def submit_review(request):
    if request.method == 'POST':
        form = ReviewForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('home')
    else:
        form = ReviewForm()
        
    return render(request, 'HTML/submit_review.html', {'form': form})

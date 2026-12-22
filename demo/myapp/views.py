from django.shortcuts import render, HttpResponse, redirect, get_object_or_404
from .models import Review, Post
from .forms import ReviewForm

# Create your views here.

# request - obiectul prin care Django transmite informatii despre cerere (adresa curenta, metoda HTTP, datele trimise)
def home(request):
    # return HttpResponse("hello world") raspunsul http trimis browserului
    reviews = Review.objects.all().order_by('-date')
    posts = Post.objects.all()
    return render(request, "HTML/home.html", {'reviews': reviews, 'posts': posts})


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


def update_review(request, review_id):
    review = get_object_or_404(Review, pk=review_id)

    if request.method == 'POST':
        form = ReviewForm(request.POST, instance=review)

        if form.is_valid():
            form.save()
         
            return redirect('home')
    else:
        form = ReviewForm(instance=review)
        
    return render(request, 'HTML/update_review.html', {'form': form})


def delete_review(request, review_id):
    review = get_object_or_404(Review, pk=review_id)

    if request.method == 'POST':
        review.delete_review()
        
        return redirect('home')
    
    return render(request, 'HTML/delete_review.html', {'review': review})


def post_detail(request, post_id):
    post = get_object_or_404(Post, pk=post_id)
    return render(request, 'HTML/post_detail.html', {'post': post})

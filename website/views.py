from django.shortcuts import render


def home(request):
    return render(request, "website/home.html")


def rooms(request):
    return render(request, "website/rooms.html")


def gallery(request):
    return render(request, "website/gallery.html")


def about(request):
    return render(request, "website/about.html")


def contact(request):
    return render(request, "website/contact.html")

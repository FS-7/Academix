from django.shortcuts import render

# Create your views here.

def officeDashboardView(request):
    return render(request, "office.html", {})

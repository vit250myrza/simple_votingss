from django.contrib import admin
from django.urls import path
from apps import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('login/', views.login_view, name='login_view'),
    path('register/', views.register_view, name='register_view'),
    path('logout/', views.logout_view, name='logout_view'),
    path('profile/', views.profile, name='profile'),
    path('create-poll/', views.create_poll, name='create_poll'),
    path('vote-details/<int:poll_id>/', views.voting_page, name='vote-details'),
    path('complaint/', views.complaint, name="complaint"),
    path('complaint-list/', views.complaint_list, name="complaint_list"),
    path('voting-list/', views.voting_list, name="voting_list"),
    path('', views.main, name='home')
]

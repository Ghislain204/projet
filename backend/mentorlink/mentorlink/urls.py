from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from . import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', views.LandingView.as_view(), name='landing'),
    path('auth/login/', views.LoginView.as_view(), name='login'),
    path('auth/register/', views.RegisterView.as_view(), name='register'),
    path('app/dashboard/', views.DashboardView.as_view(), name='dashboard'),
    path('app/profile/', views.ProfileView.as_view(), name='profile'),
    path('app/subjects/', views.SubjectsView.as_view(), name='subjects'),
    path('app/skills/', views.SkillsView.as_view(), name='skills'),
    path('app/availability/', views.AvailabilityView.as_view(), name='availability'),
    path('app/offers/', views.OffersListView.as_view(), name='offers_list'),
    path('app/offers/new/', views.OfferCreateView.as_view(), name='offer_create'),
    path('app/requests/', views.RequestsListView.as_view(), name='requests_list'),
    path('app/requests/new/', views.RequestCreateView.as_view(), name='request_create'),
    path('app/matching/', views.MatchingView.as_view(), name='matching'),
    path('app/messaging/', views.MessagingView.as_view(), name='messaging'),
    path('app/settings/', views.SettingsView.as_view(), name='settings'),
    path('api/accounts/', include('accounts.urls')),
    path('api/matching/', include('matching.urls')),
    path('api/messaging/', include('messaging.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)

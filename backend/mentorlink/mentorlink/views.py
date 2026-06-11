from django.views.generic import TemplateView

class LandingView(TemplateView):
    template_name = 'landing.html'

class LoginView(TemplateView):
    template_name = 'auth/login.html'

class RegisterView(TemplateView):
    template_name = 'auth/register.html'

class DashboardView(TemplateView):
    template_name = 'app/dashboard.html'

class ProfileView(TemplateView):
    template_name = 'app/profile.html'

class SubjectsView(TemplateView):
    template_name = 'app/subjects.html'

class SkillsView(TemplateView):
    template_name = 'app/skills.html'

class AvailabilityView(TemplateView):
    template_name = 'app/availability.html'

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['days'] = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']
        return context

class OffersListView(TemplateView):
    template_name = 'app/offers_list.html'

class OfferCreateView(TemplateView):
    template_name = 'app/offer_create.html'

class RequestsListView(TemplateView):
    template_name = 'app/requests_list.html'

class RequestCreateView(TemplateView):
    template_name = 'app/request_create.html'

class MatchingView(TemplateView):
    template_name = 'app/matching.html'

class MessagingView(TemplateView):
    template_name = 'app/messaging.html'

class SettingsView(TemplateView):
    template_name = 'app/settings.html'

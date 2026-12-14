import os

from django.contrib.auth.models import User
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = "Create or update the Django superuser from SEED_ADMIN_USERNAME / SEED_ADMIN_PASSWORD."

    def handle(self, *args, **options):
        username = (
            os.getenv("SEED_ADMIN_USERNAME", "").strip()
            or os.getenv("EMAIL_HOST_USER", "").strip()
            or "marufhasanchowdhury06@gmail.com"
        )
        password = os.getenv("SEED_ADMIN_PASSWORD", "").strip() or username
        email = os.getenv("CONTACT_INBOX_EMAIL", "").strip() or username

        for legacy in User.objects.filter(username="maruf").exclude(username=username):
            legacy.delete()

        user, created = User.objects.get_or_create(
            username=username,
            defaults={
                "email": email,
                "is_staff": True,
                "is_superuser": True,
            },
        )
        user.email = email
        user.is_staff = True
        user.is_superuser = True
        user.set_password(password)
        user.save()

        verb = "Created" if created else "Updated"
        self.stdout.write(
            self.style.SUCCESS(f"{verb} admin user {username} (password synced from env).")
        )
import os
from django.core.management.base import BaseCommand
from core.models import User

class Command(BaseCommand):
    help = 'Securely create or update a GDFA superadmin without hardcoded credentials in source code.'

    def add_arguments(self, parser):
        parser.add_argument('--username', type=str, help='Admin username')
        parser.add_argument('--email', type=str, help='Admin email')
        parser.add_argument('--password', type=str, help='Admin password')

    def handle(self, *args, **options):
        username = options.get('username') or os.getenv('INITIAL_ADMIN_USERNAME') or os.getenv('DJANGO_SUPERUSER_USERNAME') or 'vinaykadam'
        email = options.get('email') or os.getenv('INITIAL_ADMIN_EMAIL') or os.getenv('DJANGO_SUPERUSER_EMAIL') or 'vinaykadam@gwaliorfootball.org'
        password = options.get('password') or os.getenv('INITIAL_ADMIN_PASSWORD') or os.getenv('DJANGO_SUPERUSER_PASSWORD')

        if not password:
            self.stdout.write(self.style.ERROR(
                'ERROR: Password required. Provide --password or set INITIAL_ADMIN_PASSWORD in environment.'
            ))
            return

        user = User.objects.filter(username=username).first() or User.objects.filter(email=email).first()
        if not user:
            user = User(username=username, email=email)
            action = 'Created'
        else:
            action = 'Updated'

        user.username = username
        user.email = email
        user.set_password(password)
        user.role = User.Role.SUPER_ADMIN
        user.is_staff = True
        user.is_superuser = True
        user.is_active = True
        user.save()

        self.stdout.write(self.style.SUCCESS(
            f'SUCCESS: {action} Super Admin "{user.username}" ({user.email}) in Neon PostgreSQL.'
        ))


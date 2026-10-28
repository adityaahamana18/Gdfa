from .models import AuditLog

def log_action(actor, action, model_name, object_id='', object_repr='', request=None, changes=None, notes=''):
    ip = None
    email = ''
    if request:
        ip = request.META.get('HTTP_X_FORWARDED_FOR', request.META.get('REMOTE_ADDR'))
        if ip and ',' in ip:
            ip = ip.split(',')[0].strip()

    if actor and actor.is_authenticated:
        email = actor.email
    
    payload = changes or {}
    if notes:
        payload['notes'] = notes

    AuditLog.objects.create(
        actor=actor if (actor and actor.is_authenticated) else None,
        actor_email=email,
        action=action,
        model_name=model_name,
        object_id=str(object_id),
        object_repr=str(object_repr)[:255],
        ip_address=ip,
        changes=payload
    )


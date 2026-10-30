from rest_framework import viewsets, permissions, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle
from .models import Enquiry
from .serializers import PublicEnquirySerializer, AdminEnquirySerializer
from core.permissions import CanManageContent
from core.utils import log_action
from core.models import AuditLog

class EnquiryRateThrottle(AnonRateThrottle):
    scope = 'enquiry'
    rate = '10/hour'

class EnquiryViewSet(viewsets.ModelViewSet):
    queryset = Enquiry.objects.all()

    def get_throttles(self):
        if self.action == 'create':
            return [EnquiryRateThrottle()]
        return super().get_throttles()

    def get_permissions(self):
        if self.action == 'create':
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated()]

    def get_serializer_class(self):
        if not (self.request.user and self.request.user.is_authenticated):
            return PublicEnquirySerializer
        return AdminEnquirySerializer

    def get_queryset(self):
        qs = Enquiry.objects.all()
        status_param = self.request.query_params.get('status')
        if status_param:
            qs = qs.filter(status=status_param)

        type_param = self.request.query_params.get('type')
        if type_param:
            qs = qs.filter(enquiry_type=type_param)

        return qs

    def perform_create(self, serializer):
        ip = self.request.META.get('HTTP_X_FORWARDED_FOR', self.request.META.get('REMOTE_ADDR'))
        if ip and ',' in ip:
            ip = ip.split(',')[0].strip()
        
        enquiry = serializer.save(ip_address=ip)
        actor = self.request.user if self.request.user.is_authenticated else None
        log_action(actor, AuditLog.Action.CREATE, 'Enquiry', enquiry.id, f"{enquiry.get_enquiry_type_display()} from {enquiry.full_name}", request=self.request)

    def perform_update(self, serializer):
        enquiry = serializer.save()
        log_action(self.request.user, AuditLog.Action.STATUS_CHANGE, 'Enquiry', enquiry.id, f"Enquiry status: {enquiry.status}", request=self.request)

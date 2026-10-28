from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import CommitteeCategory, CommitteeMember
from .serializers import CommitteeCategorySerializer, CommitteeMemberSerializer
from core.permissions import CanManageCommittee
from core.utils import log_action
from core.models import AuditLog

class CommitteeCategoryViewSet(viewsets.ModelViewSet):
    queryset = CommitteeCategory.objects.all().prefetch_related('members')
    serializer_class = CommitteeCategorySerializer
    permission_classes = [CanManageCommittee]


class CommitteeMemberViewSet(viewsets.ModelViewSet):
    serializer_class = CommitteeMemberSerializer
    permission_classes = [CanManageCommittee]

    def get_queryset(self):
        user = self.request.user
        qs = CommitteeMember.objects.all().select_related('committee_category')
        if not (user.is_authenticated and user.can_manage_committee):
            qs = qs.filter(is_active=True)

        cat = self.request.query_params.get('category')
        if cat:
            qs = qs.filter(committee_category_id=cat)

        executive = self.request.query_params.get('executive')
        if executive:
            qs = qs.filter(is_executive_officer=executive.lower() in ['1', 'true'])

        return qs

    def perform_create(self, serializer):
        member = serializer.save()
        log_action(self.request.user, AuditLog.Action.CREATE, 'CommitteeMember', member.id, member.name, request=self.request)

    def perform_update(self, serializer):
        member = serializer.save()
        log_action(self.request.user, AuditLog.Action.UPDATE, 'CommitteeMember', member.id, member.name, request=self.request)

    def perform_destroy(self, instance):
        log_action(self.request.user, AuditLog.Action.DELETE, 'CommitteeMember', instance.id, instance.name, request=self.request)
        instance.delete()

    @action(detail=True, methods=['post'], permission_classes=[CanManageCommittee])
    def toggle_archive(self, request, pk=None):
        member = self.get_object()
        member.is_active = not member.is_active
        member.save()
        status_str = 'active' if member.is_active else 'archived'
        log_action(request.user, AuditLog.Action.STATUS_CHANGE, 'CommitteeMember', member.id, f"{member.name} marked {status_str}", request=request)
        return Response({'status': f'Member marked as {status_str}.', 'is_active': member.is_active})

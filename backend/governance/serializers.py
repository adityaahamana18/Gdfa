from rest_framework import serializers
from .models import CommitteeCategory, CommitteeMember

class CommitteeMemberSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='committee_category.name', read_only=True)
    effective_photo = serializers.ReadOnlyField()

    class Meta:
        model = CommitteeMember
        fields = '__all__'


class CommitteeCategorySerializer(serializers.ModelSerializer):
    members = CommitteeMemberSerializer(many=True, read_only=True)
    members_count = serializers.IntegerField(source='members.count', read_only=True)

    class Meta:
        model = CommitteeCategory
        fields = ['id', 'name', 'slug', 'description', 'display_order', 'members_count', 'members']


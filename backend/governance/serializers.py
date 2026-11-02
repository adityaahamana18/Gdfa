from rest_framework import serializers
from .models import CommitteeCategory, CommitteeMember

class CommitteeMemberSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='committee_category.name', read_only=True)
    photo_url = serializers.CharField(required=False, allow_blank=True)
    photo = serializers.ImageField(required=False, allow_null=True)
    effective_photo = serializers.SerializerMethodField()

    class Meta:
        model = CommitteeMember
        fields = '__all__'

    def get_effective_photo(self, obj):
        if obj.photo_url:
            return obj.photo_url
        if obj.photo:
            try:
                url = obj.photo.url
                request = self.context.get('request')
                if request and not url.startswith('http'):
                    return request.build_absolute_uri(url)
                return url
            except Exception:
                pass
        return ''


class CommitteeCategorySerializer(serializers.ModelSerializer):
    members = CommitteeMemberSerializer(many=True, read_only=True)
    members_count = serializers.IntegerField(source='members.count', read_only=True)

    class Meta:
        model = CommitteeCategory
        fields = ['id', 'name', 'slug', 'description', 'display_order', 'members_count', 'members']


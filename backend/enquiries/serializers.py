from rest_framework import serializers
from .models import Enquiry

class PublicEnquirySerializer(serializers.ModelSerializer):
    # Spam honeypot field
    honeypot = serializers.CharField(required=False, write_only=True, allow_blank=True)

    class Meta:
        model = Enquiry
        fields = [
            'id', 'enquiry_type', 'full_name', 'email', 'phone',
            'club_or_organization', 'subject', 'message', 'honeypot', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']

    def validate(self, attrs):
        if attrs.get('honeypot'):
            raise serializers.ValidationError({'honeypot': 'Spam detection triggered.'})
        attrs.pop('honeypot', None)
        return attrs

    def create(self, validated_data):
        validated_data.pop('honeypot', None)
        return super().create(validated_data)


class AdminEnquirySerializer(serializers.ModelSerializer):
    enquiry_type_display = serializers.CharField(source='get_enquiry_type_display', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)

    class Meta:
        model = Enquiry
        fields = '__all__'


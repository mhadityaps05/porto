from rest_framework import serializers
from .models import Project


class ProjectSerializer(serializers.ModelSerializer):
    tools = serializers.ListField(
        child=serializers.CharField(),
        required=False
    )

    class Meta:
        model = Project
        fields = [
            'id', 'title', 'category', 'image', 'github_link',
            'highlight', 'description', 'tools', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']
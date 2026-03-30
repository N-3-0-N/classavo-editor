from rest_framework import serializers
from .models import Chapter


class ChapterListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for the list endpoint — omits content."""
    class Meta:
        model = Chapter
        fields = ["id", "title", "created_at", "updated_at"]
        read_only_fields = ["id", "created_at", "updated_at"]


class ChapterSerializer(serializers.ModelSerializer):
    """Full serializer with Plate.js content JSON."""
    class Meta:
        model = Chapter
        fields = ["id", "title", "content", "created_at", "updated_at"]
        read_only_fields = ["id", "created_at", "updated_at"]

    def validate_content(self, value):
        """Ensure content is always a list (Plate.js TElement[])."""
        if not isinstance(value, list):
            raise serializers.ValidationError("content must be a JSON array.")
        return value
import uuid
from django.db import models


class Chapter(models.Model):
    """
    A chapter stores its entire content as a Plate.js TElement[] JSON tree.
    Question nodes (type='mcq') are embedded directly in the content,
    so their position within the text is preserved natively.
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=500)
    content = models.JSONField(default=list, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-updated_at"]

    def __str__(self) -> str:
        return self.title
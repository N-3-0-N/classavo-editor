from django.contrib import admin
from .models import Chapter


@admin.register(Chapter)
class ChapterAdmin(admin.ModelAdmin):
    list_display = ["title", "created_at", "updated_at"]
    list_filter = ["created_at", "updated_at"]
    search_fields = ["title"]
    readonly_fields = ["id", "created_at", "updated_at"]
    ordering = ["-updated_at"]
    fieldsets = (
        (None, {
            "fields": ("id", "title", "content")
        }),
        ("Timestamps", {
            "fields": ("created_at", "updated_at"),
            "classes": ("collapse",),
        }),
    )
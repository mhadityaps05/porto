from django.contrib import admin
from .models import Project


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'highlight', 'created_at')
    list_filter = ('category',)
    search_fields = ('title', 'description')
    ordering = ('-created_at',)
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('title', 'category', 'image')
        }),
        ('Links', {
            'fields': ('github_link', 'highlight')
        }),
        ('Details', {
            'fields': ('description', 'tools')
        }),
    )
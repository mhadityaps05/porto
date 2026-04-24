from django.db import models


class Project(models.Model):
    CATEGORY_CHOICES = [
        ('Web Applications', 'Web Applications'),
        ('Interactive Experiences', 'Interactive Experiences'),
        ('Creative Development', 'Creative Development'),
        ('UI/UX Design', 'UI/UX Design'),
    ]

    title = models.CharField(max_length=200)
    category = models.CharField(max_length=100, choices=CATEGORY_CHOICES)
    image = models.CharField(max_length=500, help_text="Image URL path like /project_img/project_1.png")
    github_link = models.URLField(max_length=500, blank=True)
    highlight = models.CharField(max_length=100, blank=True)
    description = models.TextField()
    tools = models.JSONField(default=list, help_text="List of tools as JSON array")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title

    def get_tools_list(self):
        if isinstance(self.tools, list):
            return self.tools
        return []
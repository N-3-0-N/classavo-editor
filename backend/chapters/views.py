from rest_framework import viewsets, status
from rest_framework.response import Response
from .models import Chapter
from .serializers import ChapterSerializer, ChapterListSerializer


class ChapterViewSet(viewsets.ModelViewSet):
    queryset = Chapter.objects.all()

    def get_serializer_class(self):
        # Use lightweight serializer for list, full for detail/create/update
        if self.action == "list":
            return ChapterListSerializer
        return ChapterSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    def update(self, request, *args, **kwargs):
        partial = kwargs.pop("partial", False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)
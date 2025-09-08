from rest_framework import generics, permissions
from .serializers import UserSerializer
from .models import User


class MeView(generics.RetrieveAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = UserSerializer

    def get_object(self):
        return self.request.user

import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { Plus, Edit, Trash2, Eye, LogOut } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { format } from "date-fns";
import type { BlogPost } from "@shared/schema";

export default function AdminBlog() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  // Check authentication
  const adminToken = sessionStorage.getItem('adminToken');
  if (!adminToken) {
    setLocation('/admin/login');
    return null;
  }

  const { data: posts, isLoading } = useQuery<BlogPost[]>({
    queryKey: ['/api/blog'],
    queryFn: () => fetch('/api/blog').then(res => res.json())
  });

  const deleteMutation = useMutation({
    mutationFn: async (postId: string) => {
      const response = await fetch(`/api/blog/${postId}`, {
        method: 'DELETE',
        headers: {
          'X-Admin-Token': adminToken,
        },
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/blog'] });
      toast({
        title: "Success",
        description: "Blog post deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete blog post",
        variant: "destructive",
      });
    },
  });

  const handleLogout = () => {
    sessionStorage.removeItem('adminToken');
    setLocation('/admin/login');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900" data-testid="admin-blog-title">
                Blog Administration
              </h1>
              <p className="text-gray-600">Manage blog posts and content</p>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/blog">
                <Button variant="outline" data-testid="button-view-public">
                  <Eye className="w-4 h-4 mr-2" />
                  View Public Blog
                </Button>
              </Link>
              <Link to="/admin/blog/new">
                <Button data-testid="button-new-post">
                  <Plus className="w-4 h-4 mr-2" />
                  New Post
                </Button>
              </Link>
              <Button 
                variant="outline" 
                onClick={handleLogout}
                data-testid="button-logout"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!posts || posts.length === 0 ? (
          <Card>
            <CardContent className="pt-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2" data-testid="no-posts-admin">
                No blog posts yet
              </h3>
              <p className="text-gray-600 mb-4">
                Create your first blog post to get started.
              </p>
              <Link to="/admin/blog/new">
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Create First Post
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">{posts.length}</div>
                  <p className="text-sm text-gray-600">Total Posts</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">
                    {posts.filter(p => p.published).length}
                  </div>
                  <p className="text-sm text-gray-600">Published</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">
                    {posts.filter(p => !p.published).length}
                  </div>
                  <p className="text-sm text-gray-600">Drafts</p>
                </CardContent>
              </Card>
            </div>

            {/* Posts List */}
            <div className="grid grid-cols-1 gap-4">
              {posts.map((post) => (
                <Card key={post.id} data-testid={`admin-post-card-${post.slug}`}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant={post.published ? "default" : "secondary"}>
                            {post.published ? "Published" : "Draft"}
                          </Badge>
                          <Badge variant="outline">{post.category}</Badge>
                        </div>
                        <h3 className="text-lg font-semibold mb-2" data-testid={`post-title-${post.slug}`}>
                          {post.title}
                        </h3>
                        <p className="text-gray-600 mb-2" data-testid={`post-excerpt-${post.slug}`}>
                          {post.excerpt}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>By {post.author}</span>
                          <span>{format(new Date(post.createdAt), 'MMM dd, yyyy')}</span>
                          <span>/{post.slug}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        {post.published && (
                          <Link to={`/blog/${post.slug}`}>
                            <Button variant="outline" size="sm" data-testid={`button-view-${post.slug}`}>
                              <Eye className="w-4 h-4" />
                            </Button>
                          </Link>
                        )}
                        <Link to={`/admin/blog/edit/${post.id}`}>
                          <Button variant="outline" size="sm" data-testid={`button-edit-${post.slug}`}>
                            <Edit className="w-4 h-4" />
                          </Button>
                        </Link>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="text-red-600 hover:text-red-700"
                              data-testid={`button-delete-${post.slug}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Blog Post</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete "{post.title}"? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => deleteMutation.mutate(post.id)}
                                className="bg-red-600 hover:bg-red-700"
                                data-testid={`confirm-delete-${post.slug}`}
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
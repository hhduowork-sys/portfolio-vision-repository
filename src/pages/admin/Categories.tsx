import { useState, useEffect } from 'react';
import { api, Category } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Plus, Pencil, Trash2 } from 'lucide-react';

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    features: '',
  });
  const [images, setImages] = useState<FileList | null>(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const data = await api.getCategories();
      setCategories(data);
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to fetch categories', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', description: '', features: '' });
    setImages(null);
    setEditingCategory(null);
  };

  const openEditDialog = (category: Category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      description: category.description,
      features: category.features?.join('\n') || '',
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const data = new FormData();
    data.append('name', formData.name);
    data.append('description', formData.description);
    data.append('features', JSON.stringify(formData.features.split('\n').map(s => s.trim()).filter(Boolean)));
    
    if (images) {
      Array.from(images).forEach(file => data.append('images', file));
    }

    if (editingCategory) {
      data.append('existing_images', JSON.stringify(editingCategory.images || []));
    }

    try {
      if (editingCategory) {
        await api.updateCategory(editingCategory.id, data);
        toast({ title: 'Success', description: 'Category updated successfully' });
      } else {
        await api.createCategory(data);
        toast({ title: 'Success', description: 'Category created successfully' });
      }
      setIsDialogOpen(false);
      resetForm();
      fetchCategories();
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to save category', variant: 'destructive' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this category?')) return;
    
    try {
      await api.deleteCategory(id);
      toast({ title: 'Success', description: 'Category deleted successfully' });
      fetchCategories();
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to delete category', variant: 'destructive' });
    }
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Categories</h1>
        <Dialog open={isDialogOpen} onOpenChange={(open) => { setIsDialogOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button className="bg-purple-600 hover:bg-purple-700"><Plus className="mr-2" size={16} /> Add Category</Button>
          </DialogTrigger>
          <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-xl">
            <DialogHeader>
              <DialogTitle>{editingCategory ? 'Edit Category' : 'Add New Category'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className="bg-gray-700 border-gray-600" />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required className="bg-gray-700 border-gray-600 min-h-[100px]" />
              </div>
              <div className="space-y-2">
                <Label>Features (one per line)</Label>
                <Textarea value={formData.features} onChange={(e) => setFormData({ ...formData, features: e.target.value })} placeholder="Feature 1&#10;Feature 2&#10;Feature 3" className="bg-gray-700 border-gray-600 min-h-[100px]" />
              </div>
              <div className="space-y-2">
                <Label>Images</Label>
                <Input type="file" multiple accept="image/*" onChange={(e) => setImages(e.target.files)} className="bg-gray-700 border-gray-600" />
              </div>
              <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700">{editingCategory ? 'Update' : 'Create'} Category</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {categories.length === 0 ? (
        <Card className="bg-gray-800 border-gray-700"><CardContent className="p-12 text-center text-gray-400">No categories yet. Add your first category!</CardContent></Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Card key={category.id} className="bg-gray-800 border-gray-700">
              {category.images?.[0] && (
                <div className="aspect-video w-full overflow-hidden rounded-t-lg">
                  <img src={category.images[0]} alt={category.name} className="w-full h-full object-cover" />
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-white">{category.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-400 text-sm line-clamp-2">{category.description}</p>
                {category.features && category.features.length > 0 && (
                  <ul className="text-sm text-gray-300 space-y-1">
                    {category.features.slice(0, 3).map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                        {feature}
                      </li>
                    ))}
                    {category.features.length > 3 && (
                      <li className="text-gray-500">+{category.features.length - 3} more</li>
                    )}
                  </ul>
                )}
                <div className="flex gap-2 pt-2 border-t border-gray-700">
                  <Button size="sm" variant="outline" onClick={() => openEditDialog(category)} className="flex-1">
                    <Pencil size={14} className="mr-1" /> Edit
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(category.id)} className="flex-1">
                    <Trash2 size={14} className="mr-1" /> Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

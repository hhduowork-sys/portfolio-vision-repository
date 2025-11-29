import { useState, useEffect } from 'react';
import { api, Testimonial } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Plus, Pencil, Trash2, Star } from 'lucide-react';

export default function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    review: '',
    company: '',
    role: '',
  });
  const [image, setImage] = useState<File | null>(null);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const data = await api.getTestimonials();
      setTestimonials(data);
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to fetch testimonials', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', review: '', company: '', role: '' });
    setImage(null);
    setEditingTestimonial(null);
  };

  const openEditDialog = (testimonial: Testimonial) => {
    setEditingTestimonial(testimonial);
    setFormData({
      name: testimonial.name,
      review: testimonial.review,
      company: testimonial.company || '',
      role: testimonial.role || '',
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const data = new FormData();
    data.append('name', formData.name);
    data.append('review', formData.review);
    data.append('company', formData.company);
    data.append('role', formData.role);
    
    if (image) {
      data.append('image', image);
    } else if (editingTestimonial?.image) {
      data.append('existing_image', editingTestimonial.image);
    }

    try {
      if (editingTestimonial) {
        await api.updateTestimonial(editingTestimonial.id, data);
        toast({ title: 'Success', description: 'Testimonial updated successfully' });
      } else {
        await api.createTestimonial(data);
        toast({ title: 'Success', description: 'Testimonial created successfully' });
      }
      setIsDialogOpen(false);
      resetForm();
      fetchTestimonials();
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to save testimonial', variant: 'destructive' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this testimonial?')) return;
    
    try {
      await api.deleteTestimonial(id);
      toast({ title: 'Success', description: 'Testimonial deleted successfully' });
      fetchTestimonials();
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to delete testimonial', variant: 'destructive' });
    }
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Testimonials</h1>
        <Dialog open={isDialogOpen} onOpenChange={(open) => { setIsDialogOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button className="bg-purple-600 hover:bg-purple-700"><Plus className="mr-2" size={16} /> Add Testimonial</Button>
          </DialogTrigger>
          <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-xl">
            <DialogHeader>
              <DialogTitle>{editingTestimonial ? 'Edit Testimonial' : 'Add New Testimonial'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className="bg-gray-700 border-gray-600" />
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Input value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} placeholder="CEO, Developer, etc." className="bg-gray-700 border-gray-600" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Company</Label>
                <Input value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className="bg-gray-700 border-gray-600" />
              </div>
              <div className="space-y-2">
                <Label>Review</Label>
                <Textarea value={formData.review} onChange={(e) => setFormData({ ...formData, review: e.target.value })} required className="bg-gray-700 border-gray-600 min-h-[100px]" />
              </div>
              <div className="space-y-2">
                <Label>Photo</Label>
                <Input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} className="bg-gray-700 border-gray-600" />
              </div>
              <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700">{editingTestimonial ? 'Update' : 'Create'} Testimonial</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {testimonials.length === 0 ? (
        <Card className="bg-gray-800 border-gray-700"><CardContent className="p-12 text-center text-gray-400">No testimonials yet. Add your first testimonial!</CardContent></Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="bg-gray-800 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  {testimonial.image ? (
                    <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover" />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-purple-600 flex items-center justify-center text-xl font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} className="text-yellow-500 fill-yellow-500" />
                      ))}
                    </div>
                    <p className="text-gray-300 italic mb-4">"{testimonial.review}"</p>
                    <p className="text-white font-semibold">{testimonial.name}</p>
                    {(testimonial.role || testimonial.company) && (
                      <p className="text-gray-400 text-sm">
                        {testimonial.role}{testimonial.role && testimonial.company && ' at '}{testimonial.company}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 mt-4 pt-4 border-t border-gray-700">
                  <Button size="sm" variant="outline" onClick={() => openEditDialog(testimonial)} className="flex-1">
                    <Pencil size={14} className="mr-1" /> Edit
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(testimonial.id)} className="flex-1">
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

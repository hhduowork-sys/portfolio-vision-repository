import { useState, useEffect } from 'react';
import { api, TeamMember } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Plus, Pencil, Trash2 } from 'lucide-react';

export default function AdminTeam() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    role: '',
    bio: '',
    skills: '',
  });
  const [image, setImage] = useState<File | null>(null);

  useEffect(() => {
    fetchTeam();
  }, []);

  const fetchTeam = async () => {
    try {
      const data = await api.getTeamMembers();
      setTeam(data);
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to fetch team members', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', role: '', bio: '', skills: '' });
    setImage(null);
    setEditingMember(null);
  };

  const openEditDialog = (member: TeamMember) => {
    setEditingMember(member);
    setFormData({
      name: member.name,
      role: member.role,
      bio: member.bio || '',
      skills: member.skills?.join(', ') || '',
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const data = new FormData();
    data.append('name', formData.name);
    data.append('role', formData.role);
    data.append('bio', formData.bio);
    data.append('skills', JSON.stringify(formData.skills.split(',').map(s => s.trim()).filter(Boolean)));
    
    if (image) {
      data.append('image', image);
    } else if (editingMember?.image) {
      data.append('existing_image', editingMember.image);
    }

    try {
      if (editingMember) {
        await api.updateTeamMember(editingMember.id, data);
        toast({ title: 'Success', description: 'Team member updated successfully' });
      } else {
        await api.createTeamMember(data);
        toast({ title: 'Success', description: 'Team member added successfully' });
      }
      setIsDialogOpen(false);
      resetForm();
      fetchTeam();
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to save team member', variant: 'destructive' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this team member?')) return;
    
    try {
      await api.deleteTeamMember(id);
      toast({ title: 'Success', description: 'Team member deleted successfully' });
      fetchTeam();
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to delete team member', variant: 'destructive' });
    }
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Team Members</h1>
        <Dialog open={isDialogOpen} onOpenChange={(open) => { setIsDialogOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button className="bg-purple-600 hover:bg-purple-700"><Plus className="mr-2" size={16} /> Add Team Member</Button>
          </DialogTrigger>
          <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-xl">
            <DialogHeader>
              <DialogTitle>{editingMember ? 'Edit Team Member' : 'Add New Team Member'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className="bg-gray-700 border-gray-600" />
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Input value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} placeholder="Developer, Designer, etc." required className="bg-gray-700 border-gray-600" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Bio</Label>
                <Textarea value={formData.bio} onChange={(e) => setFormData({ ...formData, bio: e.target.value })} className="bg-gray-700 border-gray-600 min-h-[80px]" />
              </div>
              <div className="space-y-2">
                <Label>Skills (comma-separated)</Label>
                <Input value={formData.skills} onChange={(e) => setFormData({ ...formData, skills: e.target.value })} placeholder="React, Node.js, etc." className="bg-gray-700 border-gray-600" />
              </div>
              <div className="space-y-2">
                <Label>Photo</Label>
                <Input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} className="bg-gray-700 border-gray-600" />
              </div>
              <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700">{editingMember ? 'Update' : 'Add'} Team Member</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {team.length === 0 ? (
        <Card className="bg-gray-800 border-gray-700"><CardContent className="p-12 text-center text-gray-400">No team members yet. Add your first team member!</CardContent></Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {team.map((member) => (
            <Card key={member.id} className="bg-gray-800 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  {member.image ? (
                    <img src={member.image} alt={member.name} className="w-16 h-16 rounded-full object-cover" />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-purple-600 flex items-center justify-center text-xl font-bold">
                      {member.name.charAt(0)}
                    </div>
                  )}
                  <div className="flex-1">
                    <p className="text-white font-semibold">{member.name}</p>
                    <p className="text-purple-400 text-sm mb-2">{member.role}</p>
                    {member.bio && <p className="text-gray-300 text-sm mb-2">{member.bio}</p>}
                    {member.skills && member.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-2">
                        {member.skills.map((skill) => (
                          <span key={skill} className="px-2 py-1 rounded bg-gray-700 text-xs text-gray-300">
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 mt-4 pt-4 border-t border-gray-700">
                  <Button size="sm" variant="outline" onClick={() => openEditDialog(member)} className="flex-1">
                    <Pencil size={14} className="mr-1" /> Edit
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(member.id)} className="flex-1">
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

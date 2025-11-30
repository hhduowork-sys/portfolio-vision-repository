import { useState, useEffect } from 'react';
import { api, Project } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Plus, Pencil, Trash2, ExternalLink, Github } from 'lucide-react';

export default function AdminProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    tech_stack: '',
    live_link: '',
    github_link: '',
  });
  const [techStackTags, setTechStackTags] = useState<string[]>([]);
  const [techStackInput, setTechStackInput] = useState('');
  const [images, setImages] = useState<FileList | null>(null);

  const suggestedTechs = [
    'React', 'Vue', 'Angular', 'Svelte',
    'Node.js', 'Express', 'Django', 'Flask', 'Laravel',
    'PostgreSQL', 'MongoDB', 'MySQL', 'Supabase',
    'TypeScript', 'JavaScript', 'Python', 'PHP',
    'Tailwind CSS', 'Bootstrap', 'Material UI',
    'AWS', 'Firebase', 'Vercel', 'Netlify', 'Heroku',
    'Docker', 'Kubernetes', 'Git', 'GraphQL', 'REST API'
  ];

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const data = await api.getProjects();
      setProjects(data);
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to fetch projects', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ title: '', description: '', category: '', tech_stack: '', live_link: '', github_link: '' });
    setTechStackTags([]);
    setTechStackInput('');
    setImages(null);
    setEditingProject(null);
  };

  const addTechStackTag = (tech: string) => {
    const trimmed = tech.trim();
    if (trimmed && !techStackTags.includes(trimmed)) {
      setTechStackTags([...techStackTags, trimmed]);
      setTechStackInput('');
    }
  };

  const removeTechStackTag = (tech: string) => {
    setTechStackTags(techStackTags.filter(t => t !== tech));
  };

  const openEditDialog = (project: Project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      description: project.description,
      category: project.category,
      tech_stack: project.tech_stack?.join(', ') || '',
      live_link: project.live_link || '',
      github_link: project.github_link || '',
    });
    setTechStackTags(project.tech_stack || []);
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('category', formData.category);
    data.append('tech_stack', JSON.stringify(techStackTags));
    data.append('live_link', formData.live_link);
    data.append('github_link', formData.github_link);
    
    if (images) {
      Array.from(images).forEach(file => data.append('images', file));
    }

    if (editingProject) {
      data.append('existing_images', JSON.stringify(editingProject.images || []));
    }

    try {
      if (editingProject) {
        await api.updateProject(editingProject.id, data);
        toast({ title: 'Success', description: 'Project updated successfully' });
      } else {
        await api.createProject(data);
        toast({ title: 'Success', description: 'Project created successfully' });
      }
      setIsDialogOpen(false);
      resetForm();
      fetchProjects();
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to save project', variant: 'destructive' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    
    try {
      await api.deleteProject(id);
      toast({ title: 'Success', description: 'Project deleted successfully' });
      fetchProjects();
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to delete project', variant: 'destructive' });
    }
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Projects</h1>
        <Dialog open={isDialogOpen} onOpenChange={(open) => { setIsDialogOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button className="bg-purple-600 hover:bg-purple-700"><Plus className="mr-2" size={16} /> Add Project</Button>
          </DialogTrigger>
          <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingProject ? 'Edit Project' : 'Add New Project'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required className="bg-gray-700 border-gray-600" />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Input value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} required className="bg-gray-700 border-gray-600" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required className="bg-gray-700 border-gray-600 min-h-[100px]" />
              </div>
              <div className="space-y-2">
                <Label>Tech Stack</Label>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Input 
                      value={techStackInput} 
                      onChange={(e) => setTechStackInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addTechStackTag(techStackInput);
                        }
                      }}
                      placeholder="Type and press Enter or click suggestions" 
                      className="bg-gray-700 border-gray-600" 
                    />
                    <Button type="button" onClick={() => addTechStackTag(techStackInput)} className="bg-purple-600 hover:bg-purple-700">Add</Button>
                  </div>
                  {techStackTags.length > 0 && (
                    <div className="flex flex-wrap gap-2 p-3 bg-gray-700 rounded">
                      {techStackTags.map(tech => (
                        <span key={tech} className="bg-purple-600 text-white px-3 py-1 rounded-full flex items-center gap-2 text-sm">
                          {tech}
                          <button type="button" onClick={() => removeTechStackTag(tech)} className="hover:text-red-300">×</button>
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="space-y-1">
                    <p className="text-xs text-gray-400">Suggested technologies:</p>
                    <div className="flex flex-wrap gap-1">
                      {suggestedTechs
                        .filter(tech => !techStackTags.includes(tech))
                        .map(tech => (
                          <button
                            key={tech}
                            type="button"
                            onClick={() => addTechStackTag(tech)}
                            className="text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 px-2 py-1 rounded"
                          >
                            + {tech}
                          </button>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Live Link</Label>
                  <Input value={formData.live_link} onChange={(e) => setFormData({ ...formData, live_link: e.target.value })} className="bg-gray-700 border-gray-600" />
                </div>
                <div className="space-y-2">
                  <Label>GitHub Link</Label>
                  <Input value={formData.github_link} onChange={(e) => setFormData({ ...formData, github_link: e.target.value })} className="bg-gray-700 border-gray-600" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Images</Label>
                <Input type="file" multiple accept="image/*" onChange={(e) => setImages(e.target.files)} className="bg-gray-700 border-gray-600" />
              </div>
              <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700">{editingProject ? 'Update' : 'Create'} Project</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {projects.length === 0 ? (
        <Card className="bg-gray-800 border-gray-700"><CardContent className="p-12 text-center text-gray-400">No projects yet. Add your first project!</CardContent></Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card key={project.id} className="bg-gray-800 border-gray-700">
              {project.images?.[0] && (
                <div className="aspect-video w-full overflow-hidden rounded-t-lg">
                  <img src={project.images[0]} alt={project.title} className="w-full h-full object-cover" />
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-white flex justify-between items-start">
                  <span>{project.title}</span>
                  <span className="text-xs bg-purple-600 px-2 py-1 rounded">{project.category}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-400 text-sm line-clamp-2">{project.description}</p>
                {project.tech_stack?.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {project.tech_stack.map((tech, i) => (
                      <span key={i} className="text-xs bg-gray-700 px-2 py-1 rounded">{tech}</span>
                    ))}
                  </div>
                )}
                <div className="flex gap-2">
                  {project.live_link && (
                    <a href={project.live_link} target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300">
                      <ExternalLink size={18} />
                    </a>
                  )}
                  {project.github_link && (
                    <a href={project.github_link} target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300">
                      <Github size={18} />
                    </a>
                  )}
                </div>
                <div className="flex gap-2 pt-2 border-t border-gray-700">
                  <Button size="sm" variant="outline" onClick={() => openEditDialog(project)} className="flex-1">
                    <Pencil size={14} className="mr-1" /> Edit
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(project.id)} className="flex-1">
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

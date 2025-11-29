import { useState, useEffect } from 'react';
import { api, HeroSettings } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Save } from 'lucide-react';

export default function AdminSettings() {
  const [heroSettings, setHeroSettings] = useState<HeroSettings>({
    headline: '',
    subheadline: '',
    cta_buttons: [],
  });
  const [animationFile, setAnimationFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const data = await api.getHeroSettings();
      if (data) {
        setHeroSettings(data);
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to fetch settings', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    const data = new FormData();
    data.append('headline', heroSettings.headline);
    data.append('subheadline', heroSettings.subheadline || '');
    data.append('cta_buttons', JSON.stringify(heroSettings.cta_buttons || []));
    
    if (animationFile) {
      data.append('animation_file', animationFile);
    } else if (heroSettings.animation_file) {
      data.append('existing_animation', heroSettings.animation_file);
    }

    try {
      const result = await api.updateHeroSettings(data);
      setHeroSettings(result);
      toast({ title: 'Success', description: 'Settings saved successfully' });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to save settings', variant: 'destructive' });
    } finally {
      setIsSaving(false);
    }
  };

  const updateButton = (index: number, field: 'text' | 'link', value: string) => {
    const buttons = [...(heroSettings.cta_buttons || [])];
    buttons[index] = { ...buttons[index], [field]: value };
    setHeroSettings({ ...heroSettings, cta_buttons: buttons });
  };

  const addButton = () => {
    const buttons = [...(heroSettings.cta_buttons || []), { text: '', link: '' }];
    setHeroSettings({ ...heroSettings, cta_buttons: buttons });
  };

  const removeButton = (index: number) => {
    const buttons = (heroSettings.cta_buttons || []).filter((_, i) => i !== index);
    setHeroSettings({ ...heroSettings, cta_buttons: buttons });
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div></div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Settings</h1>

      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white">Hero Section Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label className="text-gray-200">Headline</Label>
              <Input
                value={heroSettings.headline}
                onChange={(e) => setHeroSettings({ ...heroSettings, headline: e.target.value })}
                required
                className="bg-gray-700 border-gray-600 text-white"
                placeholder="Main headline text"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-gray-200">Subheadline</Label>
              <Textarea
                value={heroSettings.subheadline || ''}
                onChange={(e) => setHeroSettings({ ...heroSettings, subheadline: e.target.value })}
                className="bg-gray-700 border-gray-600 text-white min-h-[100px]"
                placeholder="Supporting text below the headline"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-gray-200">Animation File (3D/Lottie)</Label>
              <Input
                type="file"
                accept=".glb,.gltf,.json"
                onChange={(e) => setAnimationFile(e.target.files?.[0] || null)}
                className="bg-gray-700 border-gray-600 text-white"
              />
              {heroSettings.animation_file && (
                <p className="text-sm text-gray-400">Current: {heroSettings.animation_file}</p>
              )}
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-gray-200">CTA Buttons</Label>
                <Button type="button" variant="outline" size="sm" onClick={addButton}>
                  Add Button
                </Button>
              </div>
              {(heroSettings.cta_buttons || []).map((button, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className="flex-1 space-y-2">
                    <Input
                      value={button.text}
                      onChange={(e) => updateButton(index, 'text', e.target.value)}
                      placeholder="Button text"
                      className="bg-gray-700 border-gray-600 text-white"
                    />
                    <Input
                      value={button.link}
                      onChange={(e) => updateButton(index, 'link', e.target.value)}
                      placeholder="Button link (e.g., /contact)"
                      className="bg-gray-700 border-gray-600 text-white"
                    />
                  </div>
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => removeButton(index)}
                  >
                    Remove
                  </Button>
                </div>
              ))}
            </div>

            <Button type="submit" className="bg-purple-600 hover:bg-purple-700" disabled={isSaving}>
              <Save className="mr-2" size={16} />
              {isSaving ? 'Saving...' : 'Save Settings'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

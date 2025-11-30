import express from 'express';
import { supabase } from '../config/supabase.js';
import { validateContact, handleValidationErrors } from '../middleware/validation.js';

const router = express.Router();

router.get('/projects', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

router.get('/projects/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error) throw error;
    if (!data) return res.status(404).json({ error: 'Project not found' });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch project' });
  }
});

router.get('/categories', async (req, res) => {
  try {
    let { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name', { ascending: true });

    if (error) throw error;
    
    data = data?.map(cat => ({
      ...cat,
      images: typeof cat.images === 'string' ? JSON.parse(cat.images) : (cat.images || []),
      features: typeof cat.features === 'string' ? JSON.parse(cat.features) : (cat.features || []),
      templates: typeof cat.templates === 'string' ? JSON.parse(cat.templates) : (cat.templates || []),
    })) || [];
    
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

router.get('/categories/:id', async (req, res) => {
  try {
    let { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error) throw error;
    if (!data) return res.status(404).json({ error: 'Category not found' });
    
    data = {
      ...data,
      images: typeof data.images === 'string' ? JSON.parse(data.images) : (data.images || []),
      features: typeof data.features === 'string' ? JSON.parse(data.features) : (data.features || []),
      templates: typeof data.templates === 'string' ? JSON.parse(data.templates) : (data.templates || []),
    };
    
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch category' });
  }
});

router.get('/services', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('name', { ascending: true });

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

router.get('/testimonials', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
});

router.get('/team', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('team_members')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      if (error.code === 'PGRST116' || error.message?.includes('does not exist')) {
        return res.json([]);
      }
      throw error;
    }
    res.json(data || []);
  } catch (error) {
    res.json([]);
  }
});

router.get('/hero-settings', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('hero_settings')
      .select('*')
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    res.json(data || {});
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch hero settings' });
  }
});

router.get('/site-settings', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    res.json(data || {});
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch site settings' });
  }
});

router.post('/contact', validateContact, async (req, res) => {
  try {
    const { name, email, subject, message, phone } = req.body;

    const { data, error } = await supabase
      .from('contact_messages')
      .insert([{
        name,
        email,
        subject: subject || 'General Inquiry',
        message,
        phone: phone || null,
        read: false,
      }])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json({ message: 'Message sent successfully', data });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send message' });
  }
});

export default router;

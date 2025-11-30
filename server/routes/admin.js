import express from 'express';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { supabase } from '../config/supabase.js';
import { verifyToken } from '../middleware/auth.js';
import { upload } from '../config/cloudinary.js';
import { loginLimiter } from '../middleware/rateLimiter.js';
import {
  validateProject,
  validateService,
  validateCategory,
  validateTestimonial,
  validateHeroSettings,
  validateLogin,
} from '../middleware/validation.js';

const router = express.Router();

function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') {
    return false;
  }
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  
  if (bufA.length !== bufB.length) {
    return false;
  }
  
  try {
    return crypto.timingSafeEqual(bufA, bufB);
  } catch (e) {
    return false;
  }
}

router.post('/login', loginLimiter, validateLogin, async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;
    const jwtSecret = process.env.JWT_SECRET;

    console.log('[LOGIN] Email:', email);
    console.log('[LOGIN] Admin Email Configured:', !!adminEmail);
    console.log('[LOGIN] Admin Password Configured:', !!adminPassword);
    console.log('[LOGIN] JWT Secret Configured:', !!jwtSecret);

    if (!adminEmail || !adminPassword || !jwtSecret) {
      console.error('[LOGIN] Missing credentials:', { adminEmail: !!adminEmail, adminPassword: !!adminPassword, jwtSecret: !!jwtSecret });
      return res.status(500).json({ error: 'Server configuration error' });
    }

    const emailMatch = timingSafeEqual(email, adminEmail);
    const passwordMatch = timingSafeEqual(password, adminPassword);

    console.log('[LOGIN] Email Match:', emailMatch, 'Password Match:', passwordMatch);

    if (!emailMatch || !passwordMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { email: adminEmail, role: 'admin' },
      jwtSecret,
      { expiresIn: '24h' }
    );

    console.log('[LOGIN] Token generated successfully');

    // Log activity asynchronously without blocking response
    try {
      const { error: logError } = await supabase.from('admin_activity_log').insert([{
        action: 'login',
        details: 'Admin logged in successfully',
        ip_address: req.ip,
      }]);
      if (logError) console.error('[LOGIN] Activity log error:', logError.message);
    } catch (logErr) {
      console.error('[LOGIN] Activity log exception:', logErr.message);
    }

    res.json({ token, message: 'Login successful' });
  } catch (error) {
    console.error('[LOGIN] Error:', error.message, error.stack);
    res.status(500).json({ error: 'Login failed' });
  }
});

router.get('/verify', verifyToken, (req, res) => {
  res.json({ valid: true, admin: req.admin });
});

router.post('/projects', verifyToken, upload.array('images', 10), validateProject, async (req, res) => {
  try {
    const { title, description, category, tech_stack, live_link, github_link } = req.body;
    const images = req.files ? req.files.map(file => file.path) : [];

    const { data, error } = await supabase
      .from('projects')
      .insert([{
        title,
        description,
        category,
        tech_stack: tech_stack ? JSON.parse(tech_stack) : [],
        live_link,
        github_link,
        images,
      }])
      .select()
      .single();

    if (error) throw error;

    await supabase.from('admin_activity_log').insert([{
      action: 'create_project',
      details: `Created project: ${title}`,
      ip_address: req.ip,
    }]);

    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create project' });
  }
});

router.put('/projects/:id', verifyToken, upload.array('images', 10), async (req, res) => {
  try {
    const { title, description, category, tech_stack, live_link, github_link, existing_images } = req.body;
    const newImages = req.files ? req.files.map(file => file.path) : [];
    const existingImagesArray = existing_images ? JSON.parse(existing_images) : [];
    const images = [...existingImagesArray, ...newImages];

    const { data, error } = await supabase
      .from('projects')
      .update({
        title,
        description,
        category,
        tech_stack: tech_stack ? JSON.parse(tech_stack) : [],
        live_link,
        github_link,
        images,
        updated_at: new Date().toISOString(),
      })
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) throw error;

    await supabase.from('admin_activity_log').insert([{
      action: 'update_project',
      details: `Updated project: ${title}`,
      ip_address: req.ip,
    }]);

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update project' });
  }
});

router.delete('/projects/:id', verifyToken, async (req, res) => {
  try {
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;

    await supabase.from('admin_activity_log').insert([{
      action: 'delete_project',
      details: `Deleted project ID: ${req.params.id}`,
      ip_address: req.ip,
    }]);

    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete project' });
  }
});

router.post('/services', verifyToken, upload.single('icon'), validateService, async (req, res) => {
  try {
    const { name, description } = req.body;
    const icon = req.file ? req.file.path : null;

    const { data, error } = await supabase
      .from('services')
      .insert([{ name, description, icon }])
      .select()
      .single();

    if (error) throw error;

    await supabase.from('admin_activity_log').insert([{
      action: 'create_service',
      details: `Created service: ${name}`,
      ip_address: req.ip,
    }]);

    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create service' });
  }
});

router.put('/services/:id', verifyToken, upload.single('icon'), async (req, res) => {
  try {
    const { name, description, existing_icon } = req.body;
    const icon = req.file ? req.file.path : existing_icon;

    const { data, error } = await supabase
      .from('services')
      .update({ name, description, icon, updated_at: new Date().toISOString() })
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) throw error;

    await supabase.from('admin_activity_log').insert([{
      action: 'update_service',
      details: `Updated service: ${name}`,
      ip_address: req.ip,
    }]);

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update service' });
  }
});

router.delete('/services/:id', verifyToken, async (req, res) => {
  try {
    const { error } = await supabase
      .from('services')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;

    await supabase.from('admin_activity_log').insert([{
      action: 'delete_service',
      details: `Deleted service ID: ${req.params.id}`,
      ip_address: req.ip,
    }]);

    res.json({ message: 'Service deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete service' });
  }
});

router.post('/categories', verifyToken, upload.array('images', 5), validateCategory, async (req, res) => {
  try {
    const { name, description, features, templates } = req.body;
    const images = req.files ? req.files.map(file => file.path) : [];

    const { data, error } = await supabase
      .from('categories')
      .insert([{
        name,
        description,
        features: features ? JSON.parse(features) : [],
        images,
        templates: templates ? JSON.parse(templates) : [],
      }])
      .select()
      .single();

    if (error) throw error;

    await supabase.from('admin_activity_log').insert([{
      action: 'create_category',
      details: `Created category: ${name}`,
      ip_address: req.ip,
    }]);

    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create category' });
  }
});

router.put('/categories/:id', verifyToken, upload.array('images', 5), async (req, res) => {
  try {
    const { name, description, features, templates, existing_images } = req.body;
    const newImages = req.files ? req.files.map(file => file.path) : [];
    const existingImagesArray = existing_images ? JSON.parse(existing_images) : [];
    const images = [...existingImagesArray, ...newImages];

    const { data, error } = await supabase
      .from('categories')
      .update({
        name,
        description,
        features: features ? JSON.parse(features) : [],
        images,
        templates: templates ? JSON.parse(templates) : [],
        updated_at: new Date().toISOString(),
      })
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) throw error;

    await supabase.from('admin_activity_log').insert([{
      action: 'update_category',
      details: `Updated category: ${name}`,
      ip_address: req.ip,
    }]);

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update category' });
  }
});

router.delete('/categories/:id', verifyToken, async (req, res) => {
  try {
    const { error } = await supabase
      .from('categories')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;

    await supabase.from('admin_activity_log').insert([{
      action: 'delete_category',
      details: `Deleted category ID: ${req.params.id}`,
      ip_address: req.ip,
    }]);

    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete category' });
  }
});

router.post('/testimonials', verifyToken, upload.single('image'), validateTestimonial, async (req, res) => {
  try {
    const { name, review, company, role } = req.body;
    const image = req.file ? req.file.path : null;

    const { data, error } = await supabase
      .from('testimonials')
      .insert([{ name, review, image, company, role }])
      .select()
      .single();

    if (error) throw error;

    await supabase.from('admin_activity_log').insert([{
      action: 'create_testimonial',
      details: `Created testimonial from: ${name}`,
      ip_address: req.ip,
    }]);

    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create testimonial' });
  }
});

router.put('/testimonials/:id', verifyToken, upload.single('image'), async (req, res) => {
  try {
    const { name, review, company, role, existing_image } = req.body;
    const image = req.file ? req.file.path : existing_image;

    const { data, error } = await supabase
      .from('testimonials')
      .update({ name, review, image, company, role, updated_at: new Date().toISOString() })
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) throw error;

    await supabase.from('admin_activity_log').insert([{
      action: 'update_testimonial',
      details: `Updated testimonial from: ${name}`,
      ip_address: req.ip,
    }]);

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update testimonial' });
  }
});

router.delete('/testimonials/:id', verifyToken, async (req, res) => {
  try {
    const { error } = await supabase
      .from('testimonials')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;

    await supabase.from('admin_activity_log').insert([{
      action: 'delete_testimonial',
      details: `Deleted testimonial ID: ${req.params.id}`,
      ip_address: req.ip,
    }]);

    res.json({ message: 'Testimonial deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete testimonial' });
  }
});

router.get('/testimonials', verifyToken, async (req, res) => {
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

router.put('/hero-settings', verifyToken, upload.single('animation_file'), validateHeroSettings, async (req, res) => {
  try {
    const { headline, subheadline, cta_buttons } = req.body;
    const animation_file = req.file ? req.file.path : req.body.existing_animation;

    const { data: existing } = await supabase.from('hero_settings').select('id').single();

    let data, error;
    if (existing) {
      ({ data, error } = await supabase
        .from('hero_settings')
        .update({
          headline,
          subheadline,
          animation_file,
          cta_buttons: cta_buttons ? JSON.parse(cta_buttons) : [],
          updated_at: new Date().toISOString(),
        })
        .eq('id', existing.id)
        .select()
        .single());
    } else {
      ({ data, error } = await supabase
        .from('hero_settings')
        .insert([{
          headline,
          subheadline,
          animation_file,
          cta_buttons: cta_buttons ? JSON.parse(cta_buttons) : [],
        }])
        .select()
        .single());
    }

    if (error) throw error;

    await supabase.from('admin_activity_log').insert([{
      action: 'update_hero_settings',
      details: 'Updated hero settings',
      ip_address: req.ip,
    }]);

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update hero settings' });
  }
});

router.get('/contact-messages', verifyToken, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

router.put('/contact-messages/:id/read', verifyToken, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('contact_messages')
      .update({ read: true })
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to mark message as read' });
  }
});

router.delete('/contact-messages/:id', verifyToken, async (req, res) => {
  try {
    const { error } = await supabase
      .from('contact_messages')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;
    res.json({ message: 'Message deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete message' });
  }
});

router.get('/activity-log', verifyToken, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('admin_activity_log')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100);

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch activity log' });
  }
});

router.get('/dashboard-stats', verifyToken, async (req, res) => {
  try {
    const [projects, services, categories, messages, testimonials] = await Promise.all([
      supabase.from('projects').select('id', { count: 'exact' }),
      supabase.from('services').select('id', { count: 'exact' }),
      supabase.from('categories').select('id', { count: 'exact' }),
      supabase.from('contact_messages').select('id, read', { count: 'exact' }),
      supabase.from('testimonials').select('id', { count: 'exact' }),
    ]);

    const unreadMessages = messages.data?.filter(m => !m.read).length || 0;

    res.json({
      projects: projects.count || 0,
      services: services.count || 0,
      categories: categories.count || 0,
      messages: messages.count || 0,
      unreadMessages,
      testimonials: testimonials.count || 0,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
});

router.post('/team', verifyToken, upload.single('image'), async (req, res) => {
  try {
    const { name, role, bio, skills } = req.body;
    const image = req.file ? req.file.path : null;

    const { data, error } = await supabase
      .from('team_members')
      .insert([{ name, role, bio, image, skills: skills ? JSON.parse(skills) : [] }])
      .select()
      .single();

    if (error) throw error;

    await supabase.from('admin_activity_log').insert([{
      action: 'create_team_member',
      details: `Added team member: ${name}`,
      ip_address: req.ip,
    }]);

    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create team member' });
  }
});

router.put('/team/:id', verifyToken, upload.single('image'), async (req, res) => {
  try {
    const { name, role, bio, skills, existing_image } = req.body;
    const image = req.file ? req.file.path : existing_image;

    const { data, error } = await supabase
      .from('team_members')
      .update({ name, role, bio, image, skills: skills ? JSON.parse(skills) : [], updated_at: new Date().toISOString() })
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) throw error;

    await supabase.from('admin_activity_log').insert([{
      action: 'update_team_member',
      details: `Updated team member: ${name}`,
      ip_address: req.ip,
    }]);

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update team member' });
  }
});

router.delete('/team/:id', verifyToken, async (req, res) => {
  try {
    const { error } = await supabase
      .from('team_members')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;

    await supabase.from('admin_activity_log').insert([{
      action: 'delete_team_member',
      details: `Deleted team member ID: ${req.params.id}`,
      ip_address: req.ip,
    }]);

    res.json({ message: 'Team member deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete team member' });
  }
});

router.post('/upload', verifyToken, upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    res.json({ url: req.file.path });
  } catch (error) {
    res.status(500).json({ error: 'Failed to upload file' });
  }
});

export default router;

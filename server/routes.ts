import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertContactMessageSchema,
  insertBlogPostSchema,
  insertNewsletterSubscriptionSchema,
  insertTestimonialSchema,
  updateBlogPostSchema,
  updateTestimonialSchema
} from "@shared/schema";
import { z } from "zod";

// Middleware for admin authentication
const requireAdminAuth = (req: any, res: any, next: any) => {
  const adminToken = req.headers['x-admin-token'];
  const expectedToken = process.env.ADMIN_TOKEN;
  
  if (!expectedToken) {
    return res.status(500).json({ 
      success: false, 
      message: "Server configuration error: ADMIN_TOKEN not set" 
    });
  }
  
  if (!adminToken || adminToken !== expectedToken) {
    return res.status(401).json({ 
      success: false, 
      message: "Unauthorized: Valid admin token required" 
    });
  }
  
  next();
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate request body
      const validatedData = insertContactMessageSchema.parse(req.body);
      
      // Store the message
      const message = await storage.createContactMessage(validatedData);
      
      // Here you would typically send an email using nodemailer
      // For now, we'll just log the message and return success
      console.log("New contact message received:", message);
      
      res.status(201).json({ 
        success: true, 
        message: "Thank you for your message! We'll get back to you soon." 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid form data", 
          errors: error.errors 
        });
      } else {
        console.error("Error processing contact form:", error);
        res.status(500).json({ 
          success: false, 
          message: "Internal server error. Please try again later." 
        });
      }
    }
  });

  // Get all contact messages (for admin purposes)
  app.get("/api/contact-messages", async (req, res) => {
    try {
      const messages = await storage.getContactMessages();
      res.json(messages);
    } catch (error) {
      console.error("Error fetching contact messages:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Blog Posts API
  app.get("/api/blog", async (req, res) => {
    try {
      const published = req.query.published === 'true' ? true : req.query.published === 'false' ? false : undefined;
      const posts = await storage.getBlogPosts(published);
      res.json(posts);
    } catch (error) {
      console.error("Error fetching blog posts:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/blog/:slug", async (req, res) => {
    try {
      const post = await storage.getBlogPostBySlug(req.params.slug);
      if (!post) {
        return res.status(404).json({ message: "Blog post not found" });
      }
      res.json(post);
    } catch (error) {
      console.error("Error fetching blog post:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/blog", requireAdminAuth, async (req, res) => {
    try {
      const validatedData = insertBlogPostSchema.parse(req.body);
      const post = await storage.createBlogPost(validatedData);
      res.status(201).json({ success: true, post });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid blog post data", 
          errors: error.errors 
        });
      } else if (error.code === '23505') { // Unique constraint violation for slug
        res.status(409).json({ 
          success: false, 
          message: "A blog post with this slug already exists" 
        });
      } else {
        console.error("Error creating blog post:", error);
        res.status(500).json({ 
          success: false, 
          message: "Internal server error" 
        });
      }
    }
  });

  app.patch("/api/blog/:id", requireAdminAuth, async (req, res) => {
    try {
      const id = req.params.id;
      const validatedData = updateBlogPostSchema.parse(req.body);
      
      // Check if blog post exists
      const existingPost = await storage.getBlogPosts().then(posts => posts.find(p => p.id === id));
      if (!existingPost) {
        return res.status(404).json({ 
          success: false, 
          message: "Blog post not found" 
        });
      }
      
      const post = await storage.updateBlogPost(id, validatedData);
      res.json({ success: true, post });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid blog post data", 
          errors: error.errors 
        });
      } else if (error.code === '23505') { // Unique constraint violation for slug
        res.status(409).json({ 
          success: false, 
          message: "A blog post with this slug already exists" 
        });
      } else {
        console.error("Error updating blog post:", error);
        res.status(500).json({ 
          success: false, 
          message: "Internal server error" 
        });
      }
    }
  });

  app.delete("/api/blog/:id", requireAdminAuth, async (req, res) => {
    try {
      const id = req.params.id;
      
      // Check if blog post exists
      const existingPost = await storage.getBlogPosts().then(posts => posts.find(p => p.id === id));
      if (!existingPost) {
        return res.status(404).json({ 
          success: false, 
          message: "Blog post not found" 
        });
      }
      
      await storage.deleteBlogPost(id);
      res.json({ success: true, message: "Blog post deleted successfully" });
    } catch (error) {
      console.error("Error deleting blog post:", error);
      res.status(500).json({ 
        success: false, 
        message: "Internal server error" 
      });
    }
  });

  // Newsletter Subscription API
  app.get("/api/newsletter", async (req, res) => {
    try {
      const subscriptions = await storage.getNewsletterSubscriptions();
      res.json(subscriptions);
    } catch (error) {
      console.error("Error fetching newsletter subscriptions:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/newsletter", async (req, res) => {
    try {
      const validatedData = insertNewsletterSubscriptionSchema.parse(req.body);
      const subscription = await storage.createNewsletterSubscription(validatedData);
      res.status(201).json({ 
        success: true, 
        message: "Successfully subscribed to newsletter!" 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid email address", 
          errors: error.errors 
        });
      } else if (error.code === '23505') { // Unique constraint violation for email
        res.status(409).json({ 
          success: false, 
          message: "This email is already subscribed to the newsletter" 
        });
      } else {
        console.error("Error creating newsletter subscription:", error);
        res.status(500).json({ 
          success: false, 
          message: "Internal server error" 
        });
      }
    }
  });

  app.post("/api/newsletter/unsubscribe", async (req, res) => {
    try {
      const { email } = req.body;
      if (!email) {
        return res.status(400).json({ 
          success: false, 
          message: "Email is required" 
        });
      }
      await storage.unsubscribeNewsletter(email);
      res.json({ 
        success: true, 
        message: "Successfully unsubscribed from newsletter!" 
      });
    } catch (error) {
      console.error("Error unsubscribing from newsletter:", error);
      res.status(500).json({ 
        success: false, 
        message: "Internal server error" 
      });
    }
  });

  // Testimonials API
  app.get("/api/testimonials", async (req, res) => {
    try {
      const featured = req.query.featured === 'true' ? true : req.query.featured === 'false' ? false : undefined;
      const testimonials = await storage.getTestimonials(featured);
      res.json(testimonials);
    } catch (error) {
      console.error("Error fetching testimonials:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/testimonials", requireAdminAuth, async (req, res) => {
    try {
      const validatedData = insertTestimonialSchema.parse(req.body);
      const testimonial = await storage.createTestimonial(validatedData);
      res.status(201).json({ success: true, testimonial });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid testimonial data", 
          errors: error.errors 
        });
      } else {
        console.error("Error creating testimonial:", error);
        res.status(500).json({ 
          success: false, 
          message: "Internal server error" 
        });
      }
    }
  });

  app.patch("/api/testimonials/:id", requireAdminAuth, async (req, res) => {
    try {
      const id = req.params.id;
      const validatedData = updateTestimonialSchema.parse(req.body);
      
      // Check if testimonial exists
      const existingTestimonial = await storage.getTestimonials().then(testimonials => testimonials.find(t => t.id === id));
      if (!existingTestimonial) {
        return res.status(404).json({ 
          success: false, 
          message: "Testimonial not found" 
        });
      }
      
      const testimonial = await storage.updateTestimonial(id, validatedData);
      res.json({ success: true, testimonial });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid testimonial data", 
          errors: error.errors 
        });
      } else {
        console.error("Error updating testimonial:", error);
        res.status(500).json({ 
          success: false, 
          message: "Internal server error" 
        });
      }
    }
  });

  app.delete("/api/testimonials/:id", requireAdminAuth, async (req, res) => {
    try {
      const id = req.params.id;
      
      // Check if testimonial exists
      const existingTestimonial = await storage.getTestimonials().then(testimonials => testimonials.find(t => t.id === id));
      if (!existingTestimonial) {
        return res.status(404).json({ 
          success: false, 
          message: "Testimonial not found" 
        });
      }
      
      await storage.deleteTestimonial(id);
      res.json({ success: true, message: "Testimonial deleted successfully" });
    } catch (error) {
      console.error("Error deleting testimonial:", error);
      res.status(500).json({ 
        success: false, 
        message: "Internal server error" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}


import React, { useState, useEffect } from "react";
import { LandingPageConfig } from "@/api/entities";
import { UploadFile } from "@/api/integrations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Eye, Save, Upload, Palette, Type, Image, Zap, Plus, Trash2, Users, DollarSign } from "lucide-react";
import { themes } from "../components/themes/ThemeProvider";

export default function Dashboard() {
  const [config, setConfig] = useState({
    site_name: "SuperX",
    hero_title: "Build Something Amazing",
    hero_subtitle: "The most powerful platform to create and scale your business with cutting-edge technology.",
    hero_cta_text: "Get Started Free",
    theme_style: "modern",
    primary_color: "#1e40af",
    secondary_color: "#3b82f6",
    accent_color: "#06b6d4",
    logo_url: "", // Added logo_url to initial state
    features: [],
    testimonials: [],
    pricing_plans: []
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [error, setError] = useState(null); // Added error state

  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
    setIsLoading(true);
    setError(null); // Clear previous errors
    try {
      const configs = await LandingPageConfig.list();
      if (configs.length > 0) {
        // Apply defaults if fields are missing in fetched config
        setConfig({
          site_name: configs[0].site_name || "SuperX",
          hero_title: configs[0].hero_title || "Build Something Amazing",
          hero_subtitle: configs[0].hero_subtitle || "The most powerful platform to create and scale your business with cutting-edge technology.",
          hero_cta_text: configs[0].hero_cta_text || "Get Started Free",
          theme_style: configs[0].theme_style || "modern",
          primary_color: configs[0].primary_color || "#1e40af",
          secondary_color: configs[0].secondary_color || "#3b82f6",
          accent_color: configs[0].accent_color || "#06b6d4",
          logo_url: configs[0].logo_url || "", // Handle logo_url
          features: configs[0].features || [],
          testimonials: configs[0].testimonials || [],
          pricing_plans: configs[0].pricing_plans || []
        });
      }
    } catch (error) {
      console.error("Error loading config:", error);
      setError("Failed to load configuration. Using default settings."); // Set error message
    }
    setIsLoading(false);
  };

  const saveConfig = async () => {
    setIsSaving(true);
    setError(null); // Clear previous errors
    try {
      const configs = await LandingPageConfig.list();
      if (configs.length > 0) {
        await LandingPageConfig.update(configs[0].id, config);
      } else {
        await LandingPageConfig.create(config);
      }
      setError(null); // Clear error on successful save
    } catch (error) {
      console.error("Error saving config:", error);
      setError("Failed to save configuration. Please try again."); // Set error message
    }
    setIsSaving(false);
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingLogo(true);
    try {
      const { file_url } = await UploadFile({ file });
      setConfig(prev => ({ ...prev, logo_url: file_url }));
    } catch (error) {
      console.error("Error uploading logo:", error);
      setError("Failed to upload logo. Please try again.");
    }
    setUploadingLogo(false);
  };

  const handleAvatarUpload = async (e, testimonialIndex) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingAvatar(true);
    try {
      const { file_url } = await UploadFile({ file });
      updateTestimonial(testimonialIndex, 'avatar_url', file_url);
    } catch (error) {
      console.error("Error uploading avatar:", error);
      setError("Failed to upload avatar. Please try again.");
    }
    setUploadingAvatar(false);
  };

  // Feature management functions
  const addFeature = () => {
    setConfig(prev => ({
      ...prev,
      features: [...prev.features, { icon: "Zap", title: "New Feature", description: "Feature description" }]
    }));
  };

  const updateFeature = (index, field, value) => {
    setConfig(prev => ({
      ...prev,
      features: prev.features.map((feature, i) => 
        i === index ? { ...feature, [field]: value } : feature
      )
    }));
  };

  const removeFeature = (index) => {
    setConfig(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  // Testimonial management functions
  const addTestimonial = () => {
    setConfig(prev => ({
      ...prev,
      testimonials: [...prev.testimonials, { 
        name: "Customer Name", 
        role: "Job Title", 
        content: "Amazing testimonial content here...",
        avatar_url: "https://images.unsplash.com/photo-1494790108755-2616b612b5f1?w=150&h=150&fit=crop&crop=face"
      }]
    }));
  };

  const updateTestimonial = (index, field, value) => {
    setConfig(prev => ({
      ...prev,
      testimonials: prev.testimonials.map((testimonial, i) => 
        i === index ? { ...testimonial, [field]: value } : testimonial
      )
    }));
  };

  const removeTestimonial = (index) => {
    setConfig(prev => ({
      ...prev,
      testimonials: prev.testimonials.filter((_, i) => i !== index)
    }));
  };

  // Pricing plan management functions
  const addPricingPlan = () => {
    setConfig(prev => ({
      ...prev,
      pricing_plans: [...prev.pricing_plans, { 
        name: "New Plan", 
        price: "$29",
        features: ["Feature 1", "Feature 2", "Feature 3"],
        popular: false
      }]
    }));
  };

  const updatePricingPlan = (index, field, value) => {
    setConfig(prev => ({
      ...prev,
      pricing_plans: prev.pricing_plans.map((plan, i) => 
        i === index ? { ...plan, [field]: value } : plan
      )
    }));
  };

  const removePricingPlan = (index) => {
    setConfig(prev => ({
      ...prev,
      pricing_plans: prev.pricing_plans.filter((_, i) => i !== index)
    }));
  };

  const addPlanFeature = (planIndex) => {
    setConfig(prev => ({
      ...prev,
      pricing_plans: prev.pricing_plans.map((plan, i) => 
        i === planIndex ? { ...plan, features: [...plan.features, "New feature"] } : plan
      )
    }));
  };

  const updatePlanFeature = (planIndex, featureIndex, value) => {
    setConfig(prev => ({
      ...prev,
      pricing_plans: prev.pricing_plans.map((plan, i) => 
        i === planIndex ? { 
          ...plan, 
          features: plan.features.map((feature, j) => j === featureIndex ? value : feature)
        } : plan
      )
    }));
  };

  const removePlanFeature = (planIndex, featureIndex) => {
    setConfig(prev => ({
      ...prev,
      pricing_plans: prev.pricing_plans.map((plan, i) => 
        i === planIndex ? { 
          ...plan, 
          features: plan.features.filter((_, j) => j !== featureIndex)
        } : plan
      )
    }));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        {error && ( // Display error message if present
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-700">{error}</p>
            <Button onClick={loadConfig} variant="outline" size="sm" className="mt-2">
              Retry
            </Button>
          </div>
        )}
        
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">Landing Page Builder</h1>
            <p className="text-slate-600">Customize every aspect of your landing page</p>
          </div>
          <div className="flex gap-4">
            <Link to={createPageUrl("Preview")}>
              <Button variant="outline" className="gap-2">
                <Eye className="w-4 h-4" />
                Preview
              </Button>
            </Link>
            <Button onClick={saveConfig} disabled={isSaving} className="gap-2 bg-blue-600 hover:bg-blue-700">
              <Save className="w-4 h-4" />
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>

        <Tabs defaultValue="general" className="space-y-8">
          <TabsList className="grid w-full grid-cols-7 bg-white shadow-sm rounded-xl p-1">
            <TabsTrigger value="general" className="gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
              <Type className="w-4 h-4" />
              General
            </TabsTrigger>
            <TabsTrigger value="design" className="gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
              <Palette className="w-4 h-4" />
              Design
            </TabsTrigger>
            <TabsTrigger value="content" className="gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
              <Zap className="w-4 h-4" />
              Features
            </TabsTrigger>
            <TabsTrigger value="testimonials" className="gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
              <Users className="w-4 h-4" />
              Testimonials
            </TabsTrigger>
            <TabsTrigger value="pricing" className="gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
              <DollarSign className="w-4 h-4" />
              Pricing
            </TabsTrigger>
            <TabsTrigger value="media" className="gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
              <Image className="w-4 h-4" />
              Media
            </TabsTrigger>
            <TabsTrigger value="preview" className="gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
              <Eye className="w-4 h-4" />
              Live Preview
            </TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-6">
            <Card className="shadow-sm border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Type className="w-5 h-5 text-blue-600" />
                  General Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="site_name">Site Name</Label>
                    <Input
                      id="site_name"
                      value={config.site_name}
                      onChange={(e) => setConfig(prev => ({ ...prev, site_name: e.target.value }))}
                      className="text-lg"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hero_cta_text">Call-to-Action Button</Label>
                    <Input
                      id="hero_cta_text"
                      value={config.hero_cta_text}
                      onChange={(e) => setConfig(prev => ({ ...prev, hero_cta_text: e.target.value }))}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="hero_title">Hero Title</Label>
                  <Input
                    id="hero_title"
                    value={config.hero_title}
                    onChange={(e) => setConfig(prev => ({ ...prev, hero_title: e.target.value }))}
                    className="text-xl"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="hero_subtitle">Hero Subtitle</Label>
                  <Textarea
                    id="hero_subtitle"
                    value={config.hero_subtitle}
                    onChange={(e) => setConfig(prev => ({ ...prev, hero_subtitle: e.target.value }))}
                    rows={3}
                    className="text-lg"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="design" className="space-y-6">
            <Card className="shadow-sm border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="w-5 h-5 text-blue-600" />
                  Design & Theme
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Theme Style</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {Object.entries(themes).map(([key, theme]) => (
                      <button
                        key={key}
                        onClick={() => setConfig(prev => ({ ...prev, theme_style: key }))}
                        className={`p-4 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${
                          config.theme_style === key 
                            ? 'border-blue-500 ring-2 ring-blue-200' 
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className={`w-full h-12 rounded-lg mb-2 ${theme.heroBackground}`} />
                        <p className="text-sm font-medium">{theme.name}</p>
                        {config.theme_style === key && (
                          <Badge className="mt-2 bg-blue-100 text-blue-700">Active</Badge>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="primary_color">Primary Color</Label>
                    <div className="flex gap-2">
                      <Input
                        id="primary_color"
                        type="color"
                        value={config.primary_color}
                        onChange={(e) => setConfig(prev => ({ ...prev, primary_color: e.target.value }))}
                        className="w-16 h-10 p-1 rounded-lg"
                      />
                      <Input
                        value={config.primary_color}
                        onChange={(e) => setConfig(prev => ({ ...prev, primary_color: e.target.value }))}
                        className="flex-1"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="secondary_color">Secondary Color</Label>
                    <div className="flex gap-2">
                      <Input
                        id="secondary_color"
                        type="color"
                        value={config.secondary_color}
                        onChange={(e) => setConfig(prev => ({ ...prev, secondary_color: e.target.value }))}
                        className="w-16 h-10 p-1 rounded-lg"
                      />
                      <Input
                        value={config.secondary_color}
                        onChange={(e) => setConfig(prev => ({ ...prev, secondary_color: e.target.value }))}
                        className="flex-1"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="accent_color">Accent Color</Label>
                    <div className="flex gap-2">
                      <Input
                        id="accent_color"
                        type="color"
                        value={config.accent_color}
                        onChange={(e) => setConfig(prev => ({ ...prev, accent_color: e.target.value }))}
                        className="w-16 h-10 p-1 rounded-lg"
                      />
                      <Input
                        value={config.accent_color}
                        onChange={(e) => setConfig(prev => ({ ...prev, accent_color: e.target.value }))}
                        className="flex-1"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="content" className="space-y-6">
            <Card className="shadow-sm border-0">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-blue-600" />
                    Features Section
                  </div>
                  <Button onClick={addFeature} size="sm" className="gap-2">
                    <Plus className="w-4 h-4" />
                    Add Feature
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {config.features?.length === 0 ? (
                  <div className="text-center py-8 text-slate-500">
                    <Zap className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>No features added yet. Click "Add Feature" to get started.</p>
                  </div>
                ) : (
                  config.features?.map((feature, index) => (
                    <Card key={index} className="p-4">
                      <div className="grid md:grid-cols-4 gap-4 items-start">
                        <div className="space-y-2">
                          <Label>Icon</Label>
                          <Select value={feature.icon} onValueChange={(value) => updateFeature(index, 'icon', value)}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {['Zap', 'Shield', 'Rocket', 'Users', 'BarChart', 'Puzzle'].map(icon => (
                                <SelectItem key={icon} value={icon}>{icon}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="space-y-2">
                          <Label>Title</Label>
                          <Input
                            value={feature.title}
                            onChange={(e) => updateFeature(index, 'title', e.target.value)}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label>Description</Label>
                          <Textarea
                            value={feature.description}
                            onChange={(e) => updateFeature(index, 'description', e.target.value)}
                            rows={2}
                          />
                        </div>
                        
                        <div className="flex items-end h-full">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => removeFeature(index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="testimonials" className="space-y-6">
            <Card className="shadow-sm border-0">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    Testimonials Section
                  </div>
                  <Button onClick={addTestimonial} size="sm" className="gap-2">
                    <Plus className="w-4 h-4" />
                    Add Testimonial
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {config.testimonials?.length === 0 ? (
                  <div className="text-center py-8 text-slate-500">
                    <Users className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>No testimonials added yet. Click "Add Testimonial" to get started.</p>
                  </div>
                ) : (
                  config.testimonials?.map((testimonial, index) => (
                    <Card key={index} className="p-4">
                      <div className="space-y-4">
                        <div className="grid md:grid-cols-3 gap-4 items-start">
                          <div className="space-y-2">
                            <Label>Customer Name</Label>
                            <Input
                              value={testimonial.name}
                              onChange={(e) => updateTestimonial(index, 'name', e.target.value)}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label>Job Title / Role</Label>
                            <Input
                              value={testimonial.role}
                              onChange={(e) => updateTestimonial(index, 'role', e.target.value)}
                            />
                          </div>
                          
                          <div className="flex items-end justify-between h-full">
                            <div className="flex items-center gap-2">
                              {testimonial.avatar_url && (
                                <img src={testimonial.avatar_url} alt="Avatar" className="w-10 h-10 rounded-full object-cover" />
                              )}
                              <div>
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => handleAvatarUpload(e, index)}
                                  className="hidden"
                                  id={`avatar-upload-${index}`}
                                />
                                <label htmlFor={`avatar-upload-${index}`}>
                                  <Button variant="outline" size="sm" className="cursor-pointer" disabled={uploadingAvatar}>
                                    {uploadingAvatar ? "..." : "Avatar"}
                                  </Button>
                                </label>
                              </div>
                            </div>
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => removeTestimonial(index)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <Label>Testimonial Content</Label>
                          <Textarea
                            value={testimonial.content}
                            onChange={(e) => updateTestimonial(index, 'content', e.target.value)}
                            rows={3}
                            placeholder="What did the customer love about your product?"
                          />
                        </div>
                      </div>
                    </Card>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pricing" className="space-y-6">
            <Card className="shadow-sm border-0">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-blue-600" />
                    Pricing Plans
                  </div>
                  <Button onClick={addPricingPlan} size="sm" className="gap-2">
                    <Plus className="w-4 h-4" />
                    Add Plan
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {config.pricing_plans?.length === 0 ? (
                  <div className="text-center py-8 text-slate-500">
                    <DollarSign className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>No pricing plans added yet. Click "Add Plan" to get started.</p>
                  </div>
                ) : (
                  config.pricing_plans?.map((plan, planIndex) => (
                    <Card key={planIndex} className="p-6">
                      <div className="space-y-4">
                        <div className="grid md:grid-cols-4 gap-4 items-start">
                          <div className="space-y-2">
                            <Label>Plan Name</Label>
                            <Input
                              value={plan.name}
                              onChange={(e) => updatePricingPlan(planIndex, 'name', e.target.value)}
                              placeholder="e.g., Starter"
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label>Price</Label>
                            <Input
                              value={plan.price}
                              onChange={(e) => updatePricingPlan(planIndex, 'price', e.target.value)}
                              placeholder="e.g., $29 or Custom"
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label>Popular Plan</Label>
                            <div className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                checked={plan.popular}
                                onChange={(e) => updatePricingPlan(planIndex, 'popular', e.target.checked)}
                                className="rounded"
                              />
                              <span className="text-sm">Mark as popular</span>
                            </div>
                          </div>
                          
                          <div className="flex items-end justify-end h-full">
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => removePricingPlan(planIndex)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <Label>Plan Features</Label>
                            <Button
                              onClick={() => addPlanFeature(planIndex)}
                              size="sm"
                              variant="outline"
                              className="gap-2"
                            >
                              <Plus className="w-3 h-3" />
                              Add Feature
                            </Button>
                          </div>
                          <div className="space-y-2">
                            {plan.features?.map((feature, featureIndex) => (
                              <div key={featureIndex} className="flex gap-2">
                                <Input
                                  value={feature}
                                  onChange={(e) => updatePlanFeature(planIndex, featureIndex, e.target.value)}
                                  placeholder="Feature description"
                                  className="flex-1"
                                />
                                <Button
                                  variant="outline"
                                  size="icon"
                                  onClick={() => removePlanFeature(planIndex, featureIndex)}
                                  className="text-red-500 hover:text-red-700 flex-shrink-0"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="media" className="space-y-6">
            <Card className="shadow-sm border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Image className="w-5 h-5 text-blue-600" />
                  Logo & Images
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <Label>Company Logo</Label>
                  <div className="flex items-center gap-4">
                    {config.logo_url && (
                      <img src={config.logo_url} alt="Logo" className="w-16 h-16 object-contain rounded-lg border" />
                    )}
                    <div className="flex-1">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                        id="logo-upload"
                      />
                      <label htmlFor="logo-upload">
                        <Button variant="outline" className="gap-2 cursor-pointer" disabled={uploadingLogo}>
                          <Upload className="w-4 h-4" />
                          {uploadingLogo ? "Uploading..." : "Upload Logo"}
                        </Button>
                      </label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="preview">
            <Card className="shadow-sm border-0">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Eye className="w-5 h-5 text-blue-600" />
                    Live Preview
                  </div>
                  <Link to={createPageUrl("Preview")}>
                    <Button className="gap-2">
                      <Eye className="w-4 h-4" />
                      Full Preview
                    </Button>
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-100 rounded-xl p-4">
                  <iframe
                    src={createPageUrl("Preview")}
                    className="w-full h-96 rounded-lg border-2 border-white shadow-lg"
                    title="Landing Page Preview"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

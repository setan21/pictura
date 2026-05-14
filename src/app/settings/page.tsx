'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Palette, Bell, Shield, LogOut, Camera, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function SettingsPage() {
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'
  });

  const [settings, setSettings] = useState({
    theme: 'dark',
    notifications: true,
    privacy: 'private'
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Profile Settings */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Profile Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-muted" style={{ backgroundImage: `url(${profile.avatar})`, backgroundSize: 'cover' }} />
                <div>
                  <Button variant="outline" size="sm">Change Avatar</Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input 
                  id="name" 
                  value={profile.name} 
                  onChange={(e) => setProfile({...profile, name: e.target.value})} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  value={profile.email} 
                  onChange={(e) => setProfile({...profile, email: e.target.value})} 
                />
              </div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* App Settings */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                App Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Theme</Label>
                <div className="flex gap-2">
                  <Button 
                    variant={settings.theme === 'light' ? 'default' : 'outline'}
                    onClick={() => setSettings({...settings, theme: 'light'})}
                  >
                    Light
                  </Button>
                  <Button 
                    variant={settings.theme === 'dark' ? 'default' : 'outline'}
                    onClick={() => setSettings({...settings, theme: 'dark'})}
                  >
                    Dark
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Privacy</Label>
                <div className="flex gap-2">
                  <Button 
                    variant={settings.privacy === 'public' ? 'default' : 'outline'}
                    onClick={() => setSettings({...settings, privacy: 'public'})}
                  >
                    Public
                  </Button>
                  <Button 
                    variant={settings.privacy === 'private' ? 'default' : 'outline'}
                    onClick={() => setSettings({...settings, privacy: 'private'})}
                  >
                    Private
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <Label>Notifications</Label>
                <Button 
                  variant={settings.notifications ? 'default' : 'outline'}
                  onClick={() => setSettings({...settings, notifications: !settings.notifications})}
                >
                  {settings.notifications ? 'On' : 'Off'}
                </Button>
              </div>
              
              <Button className="w-full">
                <Shield className="mr-2 h-4 w-4" />
                Security Settings
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Danger Zone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="border-destructive">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <LogOut className="h-5 w-5" />
              Danger Zone
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Permanently delete your account and all your content. This action cannot be undone.
            </p>
            <Button variant="destructive">Delete Account</Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
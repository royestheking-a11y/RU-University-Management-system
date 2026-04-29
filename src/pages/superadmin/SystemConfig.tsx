import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Switch } from '../../components/ui/switch';
import { toast } from 'sonner';

export function SystemConfig() {
  const [maintenance, setMaintenance] = useState(false);
  const [registration, setRegistration] = useState(true);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">System Configuration</h1>
        <p className="text-gray-500 mt-1">Manage global system settings and feature flags.</p>
      </div>

      <div className="grid gap-6">
          <Card>
              <CardHeader>
                  <CardTitle>General Settings</CardTitle>
                  <CardDescription>Control system availability and semesters.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                          <Label>Maintenance Mode</Label>
                          <p className="text-sm text-gray-500">Disable access for all non-admin users.</p>
                      </div>
                      <Switch checked={maintenance} onCheckedChange={setMaintenance} />
                  </div>
                  <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                          <Label>Course Registration</Label>
                          <p className="text-sm text-gray-500">Allow students to register for new courses.</p>
                      </div>
                      <Switch checked={registration} onCheckedChange={setRegistration} />
                  </div>
              </CardContent>
          </Card>

          <Card>
              <CardHeader>
                  <CardTitle>University Details</CardTitle>
                  <CardDescription>Update institution information appearing on reports.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                  <div className="grid gap-2">
                      <Label>University Name</Label>
                      <Input defaultValue="RizQara University" />
                  </div>
                  <div className="grid gap-2">
                      <Label>Current Term</Label>
                      <Input defaultValue="Spring 2025" />
                  </div>
                  <Button className="w-full bg-[#800000]" onClick={() => toast.success('Settings saved')}>Save Changes</Button>
              </CardContent>
          </Card>
      </div>
    </div>
  );
}

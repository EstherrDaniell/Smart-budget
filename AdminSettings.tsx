import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Separator } from '../ui/separator';
import { toast } from 'sonner@2.0.3';

export function AdminSettings() {
  const [settings, setSettings] = useState({
    monthlyBudget: '5000',
    lowBalanceAlert: '500',
    emailNotifications: true,
    budgetAlerts: true,
    weeklyReports: false,
  });

  const handleSave = () => {
    toast.success('Settings saved successfully');
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-teal-600">Settings</h1>
        <p className="text-gray-600 mt-1">Manage system preferences and configurations</p>
      </div>

      <Card className="border-teal-100">
        <CardHeader>
          <CardTitle>Budget Settings</CardTitle>
          <CardDescription>Configure budget limits and thresholds</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="monthlyBudget">Monthly Budget Limit ($)</Label>
            <Input
              id="monthlyBudget"
              type="number"
              value={settings.monthlyBudget}
              onChange={(e) => setSettings({ ...settings, monthlyBudget: e.target.value })}
            />
            <p className="text-xs text-gray-500">
              Maximum budget allowed per month across all users
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="lowBalanceAlert">Low Balance Alert ($)</Label>
            <Input
              id="lowBalanceAlert"
              type="number"
              value={settings.lowBalanceAlert}
              onChange={(e) => setSettings({ ...settings, lowBalanceAlert: e.target.value })}
            />
            <p className="text-xs text-gray-500">
              Send alert when remaining balance falls below this amount
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="border-teal-100">
        <CardHeader>
          <CardTitle>Notification Settings</CardTitle>
          <CardDescription>Configure email and system notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Email Notifications</Label>
              <p className="text-xs text-gray-500">
                Receive email notifications for important updates
              </p>
            </div>
            <Switch
              checked={settings.emailNotifications}
              onCheckedChange={(checked) =>
                setSettings({ ...settings, emailNotifications: checked })
              }
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Budget Alerts</Label>
              <p className="text-xs text-gray-500">
                Get notified when budget limits are approaching
              </p>
            </div>
            <Switch
              checked={settings.budgetAlerts}
              onCheckedChange={(checked) =>
                setSettings({ ...settings, budgetAlerts: checked })
              }
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Weekly Reports</Label>
              <p className="text-xs text-gray-500">
                Receive weekly expense summary reports
              </p>
            </div>
            <Switch
              checked={settings.weeklyReports}
              onCheckedChange={(checked) =>
                setSettings({ ...settings, weeklyReports: checked })
              }
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-teal-100">
        <CardHeader>
          <CardTitle>System Information</CardTitle>
          <CardDescription>Application details and version info</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Version</p>
              <p>v1.0.0</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Last Updated</p>
              <p>October 31, 2025</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Environment</p>
              <p>Production</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Status</p>
              <p className="text-teal-600">Active</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} className="bg-teal-600 hover:bg-teal-700">
          Save Settings
        </Button>
      </div>
    </div>
  );
}

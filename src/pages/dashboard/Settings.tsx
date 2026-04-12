import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Settings as SettingsIcon, LogOut, User, Mail, Save, Loader2, Trophy } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const Settings = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [leaderboardOptIn, setLeaderboardOptIn] = useState(true);
  const [leaderboardLoading, setLeaderboardLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFullName(user.user_metadata?.full_name || user.user_metadata?.name || "");
      supabase.from("leaderboard_profiles").select("opt_in").eq("user_id", user.id).maybeSingle().then(({ data }) => {
        if (data) setLeaderboardOptIn(data.opt_in);
      });
    }
  }, [user]);

  const handleToggleLeaderboard = async (checked: boolean) => {
    if (!user) return;
    setLeaderboardLoading(true);
    setLeaderboardOptIn(checked);
    const { error } = await supabase.from("leaderboard_profiles").update({ opt_in: checked }).eq("user_id", user.id);
    if (error) {
      setLeaderboardOptIn(!checked);
      toast.error("Failed to update leaderboard preference");
    } else {
      toast.success(checked ? "You are now visible on the leaderboard" : "You are now hidden from the leaderboard");
    }
    setLeaderboardLoading(false);
  };

  const handleSave = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        data: { full_name: fullName },
      });
      if (error) throw error;
      await supabase.from("profiles").update({ full_name: fullName }).eq("user_id", user.id);
      toast.success("Profile updated!");
    } catch (e: any) {
      toast.error(e.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <SettingsIcon className="h-6 w-6 text-primary" />
          Settings
        </h1>
        <p className="text-muted-foreground mt-1">Manage your account and preferences</p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 shadow-card space-y-5">
        <h2 className="font-semibold flex items-center gap-2">
          <User className="h-4 w-4" /> Profile
        </h2>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Email</Label>
            <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 rounded-lg px-3 py-2.5">
              <Mail className="h-4 w-4" />
              {user?.email}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Full Name</Label>
            <Input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your name" />
          </div>
        </div>

        <Button onClick={handleSave} disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
          Save Changes
        </Button>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 shadow-card space-y-4">
        <h2 className="font-semibold flex items-center gap-2">
          <Trophy className="h-4 w-4" /> Leaderboard
        </h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Show me on the leaderboard</p>
            <p className="text-xs text-muted-foreground">Other users can see your name, scores, and streak</p>
          </div>
          <Switch checked={leaderboardOptIn} onCheckedChange={handleToggleLeaderboard} disabled={leaderboardLoading} />
        </div>
      </div>

      <div className="rounded-xl border border-destructive/30 bg-card p-6 shadow-card space-y-4">
        <h2 className="font-semibold text-destructive">Danger Zone</h2>
        <p className="text-sm text-muted-foreground">Sign out of your account on this device.</p>
        <Button variant="destructive" onClick={handleLogout}>
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );
};

export default Settings;

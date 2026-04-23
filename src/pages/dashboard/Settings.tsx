import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Settings as SettingsIcon, LogOut, User, Mail, Save, Loader2, Trophy, Camera, Trash2, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const Settings = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fullName, setFullName] = useState("");
  const [bio, setBio] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [leaderboardOptIn, setLeaderboardOptIn] = useState(true);
  const [leaderboardLoading, setLeaderboardLoading] = useState(false);

  useEffect(() => {
    if (!user) return;
    setFullName(user.user_metadata?.full_name || user.user_metadata?.name || "");
    supabase
      .from("profiles")
      .select("full_name, avatar_url, bio")
      .eq("user_id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          if (data.full_name) setFullName(data.full_name);
          setBio((data as any).bio || "");
          setAvatarUrl(data.avatar_url || null);
        }
      });
    supabase
      .from("leaderboard_profiles")
      .select("opt_in")
      .eq("user_id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (data) setLeaderboardOptIn(data.opt_in);
      });
  }, [user]);

  const handleToggleLeaderboard = async (checked: boolean) => {
    if (!user) return;
    setLeaderboardLoading(true);
    setLeaderboardOptIn(checked);
    const displayName = fullName || user.email?.split("@")[0] || "Aspirant";
    const { error } = await supabase
      .from("leaderboard_profiles")
      .upsert(
        { user_id: user.id, opt_in: checked, display_name: displayName },
        { onConflict: "user_id" },
      );
    if (error) {
      console.error(error);
      setLeaderboardOptIn(!checked);
      toast.error("Failed to update leaderboard preference");
    } else {
      toast.success(checked ? "You are now visible on the leaderboard" : "You are now hidden from the leaderboard");
    }
    setLeaderboardLoading(false);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    if (file.size > 3 * 1024 * 1024) {
      toast.error("Image must be under 3MB");
      return;
    }
    // Instant local preview
    const localPreview = URL.createObjectURL(file);
    const previousUrl = avatarUrl;
    setAvatarUrl(localPreview);
    setUploadingAvatar(true);
    try {
      const ext = file.name.split(".").pop()?.toLowerCase() || "png";
      const path = `${user.id}/avatar-${Date.now()}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(path, file, { upsert: true, cacheControl: "3600" });
      if (uploadError) throw uploadError;
      const { data: urlData } = supabase.storage.from("avatars").getPublicUrl(path);
      const publicUrl = `${urlData.publicUrl}?t=${Date.now()}`; // cache-bust
      const { error: profileError } = await supabase
        .from("profiles")
        .update({ avatar_url: publicUrl })
        .eq("user_id", user.id);
      if (profileError) throw profileError;
      setAvatarUrl(publicUrl);
      URL.revokeObjectURL(localPreview);
      toast.success("Photo updated!");
    } catch (err: any) {
      console.error(err);
      setAvatarUrl(previousUrl); // revert preview
      URL.revokeObjectURL(localPreview);
      toast.error(err.message || "Upload failed");
    } finally {
      setUploadingAvatar(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleRemoveAvatar = async () => {
    if (!user || !avatarUrl) return;
    const previousUrl = avatarUrl;
    setAvatarUrl(null); // optimistic
    setUploadingAvatar(true);
    try {
      // Best-effort delete of past objects in this user's folder
      const { data: list } = await supabase.storage.from("avatars").list(user.id);
      if (list && list.length > 0) {
        await supabase.storage
          .from("avatars")
          .remove(list.map((f) => `${user.id}/${f.name}`));
      }
      const { error } = await supabase
        .from("profiles")
        .update({ avatar_url: null })
        .eq("user_id", user.id);
      if (error) throw error;
      toast.success("Photo removed");
    } catch (err: any) {
      console.error(err);
      setAvatarUrl(previousUrl);
      toast.error(err.message || "Failed to remove photo");
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleSave = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        data: { full_name: fullName },
      });
      if (error) throw error;
      await supabase
        .from("profiles")
        .update({ full_name: fullName, bio } as any)
        .eq("user_id", user.id);
      // Sync display_name on leaderboard
      await supabase
        .from("leaderboard_profiles")
        .upsert(
          { user_id: user.id, display_name: fullName || user.email?.split("@")[0] || "Aspirant" },
          { onConflict: "user_id" },
        );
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

  const initials = (fullName || user?.email || "U").slice(0, 2).toUpperCase();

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

        {/* Avatar upload */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <Avatar className="h-20 w-20 border-2 border-border">
              <AvatarImage src={avatarUrl || undefined} alt={fullName} />
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">{initials}</AvatarFallback>
            </Avatar>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploadingAvatar}
              className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-card hover:opacity-90 disabled:opacity-50"
              aria-label="Upload photo"
            >
              {uploadingAvatar ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Camera className="h-3.5 w-3.5" />}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarUpload}
            />
          </div>
          <div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()} disabled={uploadingAvatar}>
                {uploadingAvatar ? (
                  <Loader2 className="h-3.5 w-3.5 mr-2 animate-spin" />
                ) : avatarUrl ? (
                  <RefreshCw className="h-3.5 w-3.5 mr-2" />
                ) : (
                  <Camera className="h-3.5 w-3.5 mr-2" />
                )}
                {uploadingAvatar ? "Uploading..." : avatarUrl ? "Change Photo" : "Upload Photo"}
              </Button>
              {avatarUrl && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleRemoveAvatar}
                  disabled={uploadingAvatar}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-3.5 w-3.5 mr-2" />
                  Remove
                </Button>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-2">JPG, PNG or GIF · Max 3MB</p>
          </div>
        </div>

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

          <div className="space-y-2">
            <Label>Tagline</Label>
            <Textarea
              value={bio}
              onChange={(e) => setBio(e.target.value.slice(0, 140))}
              placeholder="e.g. UPSC 2026 aspirant · GS + Sociology · Daily 6 hours"
              rows={2}
              className="resize-none"
            />
            <p className="text-xs text-muted-foreground text-right">{bio.length}/140</p>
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

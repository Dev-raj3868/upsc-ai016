import { Check, X } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface Props {
  password: string;
}

const rules = [
  { label: "At least 8 characters", test: (p: string) => p.length >= 8 },
  { label: "Contains uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { label: "Contains lowercase letter", test: (p: string) => /[a-z]/.test(p) },
  { label: "Contains a number", test: (p: string) => /\d/.test(p) },
  { label: "Contains special character", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

export function getPasswordStrength(password: string) {
  return rules.filter((r) => r.test(password)).length;
}

const strengthLabels = ["Very Weak", "Weak", "Fair", "Good", "Strong"];
const strengthColors = ["bg-destructive", "bg-orange-500", "bg-yellow-500", "bg-blue-500", "bg-emerald-500"];

export default function PasswordStrengthIndicator({ password }: Props) {
  if (!password) return null;
  const passed = getPasswordStrength(password);
  const pct = (passed / rules.length) * 100;
  const idx = Math.max(0, passed - 1);

  return (
    <div className="space-y-2 animate-fade-in">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">Password strength</span>
        <span className={`text-xs font-medium ${passed >= 4 ? "text-emerald-500" : passed >= 3 ? "text-blue-500" : "text-destructive"}`}>
          {strengthLabels[idx]}
        </span>
      </div>
      <Progress value={pct} className="h-1.5" />
      <ul className="space-y-1 pt-1">
        {rules.map((r) => {
          const ok = r.test(password);
          return (
            <li key={r.label} className={`flex items-center gap-1.5 text-xs transition-colors ${ok ? "text-emerald-500" : "text-muted-foreground"}`}>
              {ok ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
              {r.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

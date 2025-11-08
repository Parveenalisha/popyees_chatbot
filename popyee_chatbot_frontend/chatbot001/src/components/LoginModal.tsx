import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onLogin: (data: { username: string; email: string }) => void;
}

export default function LoginModal({ open, onClose, onLogin }: LoginModalProps) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    if (!username.trim() || !email.trim()) return;
    onLogin({ username, email });
    setUsername("");
    setEmail("");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">Sign In</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Name Input */}
          <Input
            placeholder="Enter your name…"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          {/* Email Input */}
          <Input
            type="email"
            placeholder="Enter your email…"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Button onClick={handleSubmit} className="w-full">
            Continue
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

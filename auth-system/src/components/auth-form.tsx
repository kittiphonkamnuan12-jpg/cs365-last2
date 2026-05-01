"use client";

import { useState } from "react";
import { Eye, EyeOff, User, Lock, Sparkles } from "lucide-react";

interface AuthFormProps {
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
}

export function AuthForm({ onSuccess, onError }: AuthFormProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [touched, setTouched] = useState({
    username: false,
    password: false,
    confirmPassword: false,
  });

  const passwordValid = formData.password.length >= 8 && /\d/.test(formData.password);
  const usernameValid = formData.username.length >= 3;
  const passwordsMatch = formData.password === formData.confirmPassword;

  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ username: true, password: true, confirmPassword: true });

    // Use a small timeout to ensure state updates are processed
    setTimeout(() => {
      const currentUsernameValid = formData.username.length >= 3;
      const currentPasswordValid = formData.password.length >= 8 && /\d/.test(formData.password);
      const currentPasswordsMatch = formData.password === formData.confirmPassword;

      if (!currentUsernameValid || !currentPasswordValid) {
        onError("Please fill in all fields correctly");
        return;
      }

      if (!isLogin && !currentPasswordsMatch) {
        onError("Passwords do not match");
        return;
      }

      // If validation passes, proceed with API call
      performApiCall();
    }, 0);
  };

  const performApiCall = async () => {
    setIsLoading(true);

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Store token in localStorage
        if (data.token) {
          localStorage.setItem('auth_token', data.token);
          localStorage.setItem('user', JSON.stringify(data.user));
        }
        
        onSuccess(data.message);
        
        if (!isLogin) {
          setIsLogin(true);
          setFormData({ username: "", password: "", confirmPassword: "" });
        }
      } else {
        onError(data.message);
      }
    } catch (error) {
      console.error('Auth error:', error);
      onError("Network error. Please try again.");
    }

    setIsLoading(false);
  };

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setTouched({ username: false, password: false, confirmPassword: false });
    setFormData({ username: "", password: "", confirmPassword: "" });
  };

  return (
    <div
      className="relative w-full max-w-md mx-auto"
      style={{
        perspective: "1500px",
      }}
    >
      {/* Glassmorphic Card */}
      <div
        className="relative rounded-3xl p-8 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.18)",
          boxShadow: `
            0 8px 32px rgba(0, 0, 0, 0.37),
            0 25px 80px -20px rgba(139, 92, 246, 0.3),
            inset 0 1px 1px rgba(255,255,255,0.15),
            inset 0 -1px 1px rgba(0,0,0,0.1)
          `,
          transform: "rotateX(2deg) rotateY(-1deg)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Glass reflections */}
        <div
          className="absolute inset-x-0 top-0 h-24 rounded-t-3xl pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, rgba(255,255,255,0.12) 0%, transparent 100%)",
          }}
        />
        <div
          className="absolute top-4 right-4 w-32 h-32 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)",
          }}
        />

        {/* Header */}
        <div className="relative text-center mb-8">
          <div 
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
            style={{
              background: "linear-gradient(135deg, rgba(139, 92, 246, 0.4) 0%, rgba(236, 72, 153, 0.4) 100%)",
              boxShadow: "0 10px 30px -10px rgba(139, 92, 246, 0.5), inset 0 1px 1px rgba(255,255,255,0.2)",
            }}
          >
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="text-white/60 mt-2 text-sm">
            {isLogin
              ? "Enter your credentials to access your account"
              : "Fill in your details to get started"}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="relative space-y-5">
          {/* Username Input */}
          <div className="space-y-2">
            <label htmlFor="username" className="text-white/80 text-sm font-medium pl-1">
              Username
            </label>
            <div className="relative">
              <div
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
              >
                <User className="w-5 h-5" />
              </div>
              <input
                id="username"
                type="text"
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
                onBlur={() => setTouched({ ...touched, username: true })}
                placeholder="Enter your username"
                required
                className={`
                  w-full pl-12 pr-4 py-4 rounded-xl
                  bg-black/30 text-white placeholder:text-white/30
                  border transition-all duration-300
                  focus:outline-none focus:ring-2 focus:ring-violet-500/50
                  ${touched.username && !usernameValid
                    ? "border-red-500/50"
                    : "border-white/10 hover:border-white/20"
                  }
                `}
                style={{
                  boxShadow: "inset 0 2px 8px rgba(0,0,0,0.3), inset 0 1px 3px rgba(0,0,0,0.2)",
                }}
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-2">
            <label htmlFor="password" className="text-white/80 text-sm font-medium pl-1">
              Password
            </label>
            <div className="relative">
              <div
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
              >
                <Lock className="w-5 h-5" />
              </div>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                onBlur={() => setTouched({ ...touched, password: true })}
                placeholder="Enter your password"
                required
                className={`
                  w-full pl-12 pr-12 py-4 rounded-xl
                  bg-black/30 text-white placeholder:text-white/30
                  border transition-all duration-300
                  focus:outline-none focus:ring-2 focus:ring-violet-500/50
                  ${touched.password && !passwordValid
                    ? "border-red-500/50"
                    : "border-white/10 hover:border-white/20"
                  }
                `}
                style={{
                  boxShadow: "inset 0 2px 8px rgba(0,0,0,0.3), inset 0 1px 3px rgba(0,0,0,0.2)",
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            {/* Password validation hint */}
            <p
              className={`text-xs pl-1 transition-colors duration-300 ${
                touched.password && !passwordValid
                  ? "text-red-400"
                  : "text-white/40"
              }`}
            >
              Must be at least 8 characters and contain 1 number
            </p>
          </div>

          {/* Confirm Password Input (only for registration) */}
          {!isLogin && (
            <div className="space-y-2">
              <label htmlFor="confirm-password" className="text-white/80 text-sm font-medium pl-1">
                Confirm Password
              </label>
              <div className="relative">
                <div
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
                >
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  id="confirm-password"
                  type={showPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({ ...formData, confirmPassword: e.target.value })
                  }
                  onBlur={() => setTouched({ ...touched, confirmPassword: true })}
                  placeholder="Confirm your password"
                  required
                  className={`
                    w-full pl-12 pr-4 py-4 rounded-xl
                    bg-black/30 text-white placeholder:text-white/30
                    border transition-all duration-300
                    focus:outline-none focus:ring-2 focus:ring-violet-500/50
                    ${touched.confirmPassword && !passwordsMatch
                      ? "border-red-500/50"
                      : "border-white/10 hover:border-white/20"
                    }
                  `}
                  style={{
                    boxShadow: "inset 0 2px 8px rgba(0,0,0,0.3), inset 0 1px 3px rgba(0,0,0,0.2)",
                  }}
                />
              </div>
              {touched.confirmPassword && !passwordsMatch && (
                <p className="text-xs pl-1 text-red-400">
                  Passwords do not match
                </p>
              )}
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            {/* Login Button */}
            <button
              type={isLogin ? "submit" : "button"}
              onClick={() => !isLogin && setIsLogin(true)}
              disabled={isLoading}
              className={`
                flex-1 py-4 rounded-xl font-semibold text-sm
                transition-all duration-200 transform
                ${isLogin
                  ? "text-white active:scale-[0.98]"
                  : "text-white/60 hover:text-white/80"
                }
                disabled:opacity-50 disabled:cursor-not-allowed
              `}
              style={
                isLogin
                  ? {
                      background: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
                      boxShadow: `
                        0 4px 15px rgba(139, 92, 246, 0.4),
                        0 10px 30px -10px rgba(139, 92, 246, 0.6),
                        inset 0 1px 1px rgba(255,255,255,0.2),
                        inset 0 -2px 4px rgba(0,0,0,0.2)
                      `,
                    }
                  : {
                      background: "rgba(255,255,255,0.05)",
                      boxShadow: "inset 0 1px 1px rgba(255,255,255,0.05)",
                    }
              }
            >
              {isLogin && isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Processing...
                </span>
              ) : (
                "Login"
              )}
            </button>

            {/* Register Button */}
            <button
              type={!isLogin ? "submit" : "button"}
              onClick={() => isLogin && setIsLogin(false)}
              disabled={isLoading}
              className={`
                flex-1 py-4 rounded-xl font-semibold text-sm
                transition-all duration-200 transform
                ${!isLogin
                  ? "text-white active:scale-[0.98]"
                  : "text-white/60 hover:text-white/80"
                }
                disabled:opacity-50 disabled:cursor-not-allowed
              `}
              style={
                !isLogin
                  ? {
                      background: "linear-gradient(135deg, #ec4899 0%, #db2777 100%)",
                      boxShadow: `
                        0 4px 15px rgba(236, 72, 153, 0.4),
                        0 10px 30px -10px rgba(236, 72, 153, 0.6),
                        inset 0 1px 1px rgba(255,255,255,0.2),
                        inset 0 -2px 4px rgba(0,0,0,0.2)
                      `,
                    }
                  : {
                      background: "rgba(255,255,255,0.05)",
                      boxShadow: "inset 0 1px 1px rgba(255,255,255,0.05)",
                    }
              }
            >
              {!isLogin && isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Processing...
                </span>
              ) : (
                "Register"
              )}
            </button>
          </div>
        </form>

        {/* Footer */}
        <div className="relative mt-8 pt-6 border-t border-white/10 text-center">
          <p className="text-white/40 text-sm">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              type="button"
              onClick={toggleForm}
              className="text-violet-400 hover:text-violet-300 font-medium transition-colors"
            >
              {isLogin ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

import { LucideLoader2, TriangleAlert } from "lucide-react";
import { FaCheck } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router";

export const SignupCard = ({
  signupForm,
  setSignupForm,
  validationError,
  onSignupFormSubmit,
  error,
  isPending,
  isSuccess,
}) => {
  return (
    <Card className="w-full border border-slate-200/80 bg-white/95 shadow-xl shadow-slate-900/5 backdrop-blur">
      <CardHeader className="space-y-2 pb-5 text-center">
        <CardTitle className="text-2xl font-semibold tracking-tight text-slate-900">
          Create your account
        </CardTitle>
        <CardDescription className="text-slate-500">
          Get started with your workspace.
        </CardDescription>

        {validationError && (
          <div
            role="alert"
            className="mb-2 flex items-center gap-x-2 rounded-lg border border-red-200 bg-red-50 p-3 text-left text-sm text-red-700"
          >
            <TriangleAlert className="size-5 shrink-0" />
            <p>{validationError.message}</p>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-2 flex items-center gap-x-2 rounded-lg border border-red-200 bg-red-50 p-3 text-left text-sm text-red-700"
          >
            <TriangleAlert className="size-5 shrink-0" />
            <p>{error.message}</p>
          </div>
        )}

        {isSuccess && (
          <div
            role="status"
            className="mb-2 flex items-center gap-x-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-left text-sm text-emerald-800"
          >
            <FaCheck className="size-5 shrink-0" />
            <p>
              Successfully signed up. You will be redirected to the login page
              in a few seconds.
              <LucideLoader2 className="animate-spin ml-2 inline size-4" />
            </p>
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-5">
        <form className="space-y-4" onSubmit={onSignupFormSubmit}>
          <div className="space-y-2">
            <label htmlFor="signup-email" className="text-sm font-medium text-slate-700">
              Email address
            </label>
            <Input
              id="signup-email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              onChange={(e) =>
                setSignupForm({ ...signupForm, email: e.target.value })
              }
              value={signupForm?.email || ""}
              type="email"
              disabled={isPending}
              className="h-11 rounded-lg border-slate-200 bg-white px-3 text-sm shadow-sm placeholder:text-slate-400 focus-visible:border-indigo-500 focus-visible:ring-indigo-500/20"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="signup-password" className="text-sm font-medium text-slate-700">
              Password
            </label>
            <Input
              id="signup-password"
              autoComplete="new-password"
              placeholder="Create a password"
              required
              onChange={(e) =>
                setSignupForm({ ...signupForm, password: e.target.value })
              }
              value={signupForm?.password || ""}
              type="password"
              disabled={isPending}
              className="h-11 rounded-lg border-slate-200 bg-white px-3 text-sm shadow-sm placeholder:text-slate-400 focus-visible:border-indigo-500 focus-visible:ring-indigo-500/20"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="signup-confirm-password" className="text-sm font-medium text-slate-700">
              Confirm password
            </label>
            <Input
              id="signup-confirm-password"
              autoComplete="new-password"
              placeholder="Enter your password again"
              required
              onChange={(e) =>
                setSignupForm({ ...signupForm, confirmPassword: e.target.value })
              }
              value={signupForm?.confirmPassword || ""}
              type="password"
              disabled={isPending}
              className="h-11 rounded-lg border-slate-200 bg-white px-3 text-sm shadow-sm placeholder:text-slate-400 focus-visible:border-indigo-500 focus-visible:ring-indigo-500/20"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="signup-username" className="text-sm font-medium text-slate-700">
              Username
            </label>
            <Input
              id="signup-username"
              autoComplete="username"
              placeholder="Choose a username"
              required
              onChange={(e) =>
                setSignupForm({ ...signupForm, username: e.target.value })
              }
              value={signupForm?.username || ""}
              type="text"
              disabled={isPending}
              className="h-11 rounded-lg border-slate-200 bg-white px-3 text-sm shadow-sm placeholder:text-slate-400 focus-visible:border-indigo-500 focus-visible:ring-indigo-500/20"
            />
          </div>
          <Button
            disabled={isPending}
            size="lg"
            type="submit"
            className="h-11 w-full rounded-lg bg-indigo-600 text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-700"
          >
            {isPending ? "Creating account..." : "Continue"}
          </Button>
        </form>

        <Separator />

        <p className="text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link
            to="/auth/signin"
            className="font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
          >
            Sign In
          </Link>
        </p>
      </CardContent>
    </Card>
  );
};

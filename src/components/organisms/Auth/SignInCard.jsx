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

export const SignInCard = ({
  signinForm,
  setSigninForm,
  validationError,
  error,
  isPending,
  onSigninFormSubmit,
}) => {
  return (
    <Card className="w-full border border-slate-200/80 bg-white/95 shadow-xl shadow-slate-900/5 backdrop-blur">
      <CardHeader className="space-y-2 pb-5 text-center">
        <CardTitle className="text-2xl font-semibold tracking-tight text-slate-900">
          Welcome back
        </CardTitle>
        <CardDescription className="text-slate-500">
          Sign in to continue to your workspace.
        </CardDescription>
        {validationError && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-3 text-left text-sm text-red-700"
          >
            {validationError.message}
          </p>
        )}
        {error && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-3 text-left text-sm text-red-700"
          >
            {error.message}
          </p>
        )}
      </CardHeader>
      <CardContent className="space-y-5">
        <form className="space-y-4" onSubmit={onSigninFormSubmit}>
          <div className="space-y-2">
            <label htmlFor="signin-email" className="text-sm font-medium text-slate-700">
              Email address
            </label>
            <Input
              id="signin-email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              onChange={(e) =>
                setSigninForm({ ...signinForm, email: e.target.value })
              }
              value={signinForm.email}
              type="email"
              disabled={isPending}
              className="h-11 rounded-lg border-slate-200 bg-white px-3 text-sm shadow-sm placeholder:text-slate-400 focus-visible:border-indigo-500 focus-visible:ring-indigo-500/20"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="signin-password" className="text-sm font-medium text-slate-700">
              Password
            </label>
            <Input
              id="signin-password"
              autoComplete="current-password"
              placeholder="Enter your password"
              required
              onChange={(e) =>
                setSigninForm({ ...signinForm, password: e.target.value })
              }
              value={signinForm.password}
              type="password"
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
            {isPending ? "Signing in..." : "Continue"}
          </Button>
        </form>

        <Separator />

        <p className="text-center text-sm text-slate-500">
          New to Workspace?{" "}
          <Link
            to="/auth/signup"
            className="font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
          >
            Create an account
          </Link>
        </p>
      </CardContent>
    </Card>
  );
};

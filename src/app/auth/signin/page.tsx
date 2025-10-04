import SignInForm from "@/components/auth/SignInForm";

export const metadata = {
  title: "Sign In | HealthSight",
  description: "Sign in to your HealthSight account",
};

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
      <SignInForm />
    </div>
  );
}

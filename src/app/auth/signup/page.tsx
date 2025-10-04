import SignUpForm from "@/components/auth/SignUpForm";

export const metadata = {
  title: "Sign Up | HealthSight",
  description: "Create your HealthSight account",
};

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
      <SignUpForm />
    </div>
  );
}

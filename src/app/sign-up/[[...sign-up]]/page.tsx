import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <SignUp
        fallbackRedirectUrl="/home"
        appearance={{
          elements: {
            formButtonPrimary: "bg-indigo-600 hover:bg-indigo-700 text-sm",
            card: "shadow-xl border border-slate-200 rounded-3xl",
          },
        }}
      />
    </div>
  );
}

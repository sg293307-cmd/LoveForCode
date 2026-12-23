import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { RegisterForm } from "@/components/RegisterForm";

export const metadata: Metadata = {
  title: "Register // Love For Code 2.0 — Zero Hour",
  description:
    "Register your team for Love For Code 2.0 — Zero Hour at NIT Patna. 36 hours, 6 tracks, ₹17,000 prize pool. 12–14 February 2027.",
};

export default function RegisterPage() {
  return (
    <>
      <main id="main">
        <RegisterForm />
      </main>
      <Footer compact />
    </>
  );
}

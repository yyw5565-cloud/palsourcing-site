import Header from "@/components/Header";
import RegisterForm from "@/components/RegisterForm";
import Footer from "@/components/Footer";

export default function RegisterPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-surface-50 to-white pt-32 pb-24">
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-semibold text-brand-600 bg-brand-50 px-4 py-1.5 rounded-full mb-4">
            Free Registration
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-surface-900 mb-2">
            Start Your Personalized Sourcing
          </h1>
          <p className="text-surface-500 max-w-md mx-auto">
            Register and set your industry preferences — PalBase will show products tailored to you
          </p>
        </div>
        <RegisterForm />
      </main>
      <Footer />
    </>
  );
}

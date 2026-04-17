import { Footer } from "@/components/ui/footer-section";

export default function FooterDemo() {
  return (
    <div className="relative flex min-h-svh flex-col">
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="text-center">
          <h1 className="font-mono text-4xl font-bold text-white mb-4">
            Softura Solutions
          </h1>
          <p className="text-gray-300 text-lg">
            Scroll Down to see the new Footer!
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}

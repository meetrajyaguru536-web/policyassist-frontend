import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import UploadSection from "@/components/UploadSection";
import DemoSection from "@/components/DemoSection";
import FeaturesGrid from "@/components/FeaturesGrid";
import Footer from "@/components/Footer";
import CanvasSequence from "@/components/CanvasSequence";

export default function LandingPage() {
  const storySequence = [
    { range: [1, 20] as [number, number], text: "Tired of reading 100-page policy documents?" },
    { range: [21, 40] as [number, number], text: "What if you could just ask questions?" },
    { range: [41, 60] as [number, number], text: "Meet PolicyAssist - your AI document assistant" },
  ];

  const explosionSequence = [
    { range: [1, 60] as [number, number], text: "We break down complex documents into simple answers" },
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />

      {/* Demo Video Section */}
      <div id="demo">
        <DemoSection />
      </div>

      <UploadSection />

      {/* Story Animation Section */}
      <div id="about">
        <CanvasSequence
          basePath="/images/story/"
          frameCount={60}
          containerHeight="300vh"
          textSequence={storySequence}
        />
      </div>

      {/* Explosion Animation Section */}
      <CanvasSequence
        basePath="/images/explosion/"
        frameCount={60}
        containerHeight="200vh"
        textSequence={explosionSequence}
      />

      <FeaturesGrid />

      {/* How it works (briefly integrated into features/flow) */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { step: "1", title: "Upload", desc: "Drag and drop your policy documents (PDF, TXT)" },
              { step: "2", title: "Ask", desc: "Type any question about your document in natural language" },
              { step: "3", title: "Solve", desc: "Get instant answers with direct sources cited" },
            ].map((item, idx) => (
              <div key={idx} className="relative p-8 rounded-3xl bg-slate-50 border border-slate-100 animate-float" style={{ animationDelay: `${idx * 0.5}s` }}>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-primary-blue text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mt-4 mb-2">{item.title}</h3>
                <p className="text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

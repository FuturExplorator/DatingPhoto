import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="gradient-bg min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="container flex items-center justify-between py-4">
          <div className="text-xl font-bold text-white">
            Dating Photos
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-300 hover:text-white transition">Features</a>
            <a href="#how-it-works" className="text-gray-300 hover:text-white transition">How It Works</a>
            <Link href="/pricing" className="text-gray-300 hover:text-white transition">Pricing</Link>
            <a href="#faq" className="text-gray-300 hover:text-white transition">FAQ</a>
          </div>
          <button className="btn-primary text-sm py-2 px-4">
            Get Started Free
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="section pt-32 pb-20">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="mb-6">
                Get More Matches with{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                  Dating Photos
                </span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Free photo analysis powered by dating research. See what&apos;s working with your dating photos — and generate dating profile photos that get more right swipes.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="btn-primary">
                  Analyze My Photos Free
                </button>
                <button className="btn-secondary">
                  See How It Works
                </button>
              </div>
              <div className="mt-6 flex items-center gap-6 text-sm text-gray-400">
                <span className="flex items-center gap-2">✓ Free analysis</span>
                <span className="flex items-center gap-2">✓ No credit card</span>
                <span className="flex items-center gap-2">✓ Fast analysis</span>
              </div>
            </div>
            <div className="relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="glow rounded-2xl overflow-hidden">
                <Image
                  src="/images/hero.png"
                  alt="Dating Photos App - AI-powered dating profile photo analysis"
                  width={600}
                  height={400}
                  className="rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="section bg-black/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="mb-6">Your Dating Photos Might Be Holding You Back</h2>
            <p className="text-lg text-gray-300 mb-8">
              Research from Princeton University shows that first impressions form in just 100 milliseconds.
              Without honest feedback, you could be unknowingly sabotaging your match rate with photos that don&apos;t showcase your best qualities.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { img: "/images/problem-mirror.png", title: "No Honest Feedback", desc: "Friends say \"it looks fine\" but your match rate tells a different story." },
              { img: "/images/problem-sunglasses.png", title: "Wrong Photo Choices", desc: "Sunglasses and hidden faces make you seem untrustworthy." },
              { img: "/images/problem-messy.png", title: "Low Effort Signals", desc: "Bad lighting and messy rooms suggest you don't care." },
              { img: "/images/problem-party.png", title: "Pure Guesswork", desc: "Choosing photos based on personal preference often backfires." },
            ].map((item, i) => (
              <div key={i} className="card text-center p-4">
                <div className="relative w-full aspect-[3/4] mb-4 overflow-hidden rounded-lg border border-white/10">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="text-gray-300">
              Dating Photos gives you the objective, research-backed feedback you need to fix these issues instantly.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="mb-4">Key Features</h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-4">
              Science-backed, privacy-focused, and designed to help you get more matches.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: "🔍", title: "Free Photo Analysis", desc: "Get instant feedback on smile, lighting, and composition. No credit card required." },
              { icon: "🔬", title: "Research-Informed Scoring", desc: "Our AI is trained on data from Princeton and Cornell studies on first impressions." },
              { icon: "✨", title: "AI Photo Generation", desc: "Generate authentic photos in natural settings like coffee shops and hiking trails." },
              { icon: "🎨", title: "Anti-AI Look", desc: "We focus on realistic details to avoid the fake, plastic look of typical AI filters." },
              { icon: "🔒", title: "Privacy First", desc: "Your photos are encrypted and never shared. We don't train our models on your data." },
              { icon: "📱", title: "Universal Compatibility", desc: "Works for Tinder, Bumble, Hinge, and all major dating platforms." },
            ].map((feature, i) => (
              <div key={i} className="card group cursor-pointer">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
                <h3 className="mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="section bg-black/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="mb-4">How It Works</h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Get better photos in minutes.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Upload Photos", desc: "Upload 1-10 photos. We support JPG, PNG, and HEIC up to 10MB.", img: "/images/step1.png" },
              { step: "2", title: "Get Analysis", desc: "See scores for smile, eye contact, and opportunities to improve.", img: "/images/step2.png" },
              { step: "3", title: "Generate", desc: "Choose a scene (Coffee Shop, Dog Park, etc.) and generate.", img: "/images/step3.png" },
              { step: "4", title: "Download", desc: "Get high-res photos ready for your dating profile.", img: "/images/step4.png" },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-xl font-bold mx-auto mb-4 shadow-lg">
                  {item.step}
                </div>
                <h3 className="mb-2 text-lg">{item.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{item.desc}</p>
                <div className="rounded-xl overflow-hidden border border-gray-700">
                  <Image
                    src={item.img}
                    alt={`Step ${item.step}: ${item.title}`}
                    width={300}
                    height={200}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="section">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-6">See Your Photo Scores Instantly</h2>
              <p className="text-gray-300 text-lg mb-6">
                Our AI analyzes your photos against research-backed criteria to show you exactly what to fix.
              </p>
              <ul className="space-y-4">
                {["Smile & Warmth Score", "Eye Contact Intensity", "Authenticity Check", "Technical Quality"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 text-sm">✓</span>
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glow rounded-2xl overflow-hidden">
              <Image
                src="/images/dashboard.png"
                alt="Photo Analysis Dashboard showing scoring breakdown"
                width={600}
                height={450}
                className="rounded-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Demo Video Section */}
      <section className="section bg-black/30">
        <div className="container">
          <h2 className="text-center mb-4">See Dating Photos in Action</h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            Watch how easy it is to analyze your photos and generate better dating profile pictures.
            The entire process takes just a few minutes.
          </p>
          <div className="max-w-4xl mx-auto">
            <div className="glow rounded-2xl overflow-hidden">
              <video
                className="w-full rounded-2xl"
                controls
                autoPlay
                muted
                loop
                playsInline
              >
                <source src="/images/demo-video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Before/After Carousel Section */}
      <section className="section overflow-hidden">
        <div className="container mb-12">
          <div className="text-center">
            <h2 className="mb-4">Real Transformations</h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              See the difference optimization and AI generation can make.
            </p>
          </div>
        </div>

        {/* Infinite Scrolling Marquee */}
        <div className="w-full overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
          <div className="flex items-center animate-scroll gap-6 px-3 py-4 w-max hover:[animation-play-state:paused]">
            {[...Array(2)].map((_, groupIndex) => (
              <div key={groupIndex} className="flex gap-6 shrink-0">
                {/* Case 1: Sunglasses Removal */}
                <div className="card w-80 flex-shrink-0">
                  <div className="text-sm text-purple-400 font-medium mb-2">Optimization</div>
                  <h3 className="text-lg font-semibold mb-3">Hidden Eyes → Eye Contact</h3>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-black/30 rounded-lg p-2 text-center">
                      <div className="text-3xl mb-1">😎</div>
                      <div className="text-xs text-gray-500">Before: Sunglasses</div>
                      <div className="text-red-400 text-sm font-medium">Score: Low</div>
                    </div>
                    <div className="bg-black/30 rounded-lg p-2 text-center">
                      <div className="text-3xl mb-1">😊</div>
                      <div className="text-xs text-gray-500">After: Eye Contact</div>
                      <div className="text-green-400 text-sm font-medium">Score: High</div>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm">Eye contact builds trust instantly.</p>
                </div>

                {/* Case 2: Blurry to Clear */}
                <div className="card w-80 flex-shrink-0">
                  <div className="text-sm text-purple-400 font-medium mb-2">Optimization</div>
                  <h3 className="text-lg font-semibold mb-3">Blurry → Sharp</h3>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-black/30 rounded-lg p-2 text-center">
                      <div className="text-3xl mb-1">📱</div>
                      <div className="text-xs text-gray-500">Before: Blurry</div>
                      <div className="text-red-400 text-sm font-medium">Score: Low</div>
                    </div>
                    <div className="bg-black/30 rounded-lg p-2 text-center">
                      <div className="text-3xl mb-1">📸</div>
                      <div className="text-xs text-gray-500">After: Sharp</div>
                      <div className="text-green-400 text-sm font-medium">Score: High</div>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm">High quality photos signal effort.</p>
                </div>

                {/* Case 3: Group to Solo */}
                <div className="card w-80 flex-shrink-0">
                  <div className="text-sm text-purple-400 font-medium mb-2">Optimization</div>
                  <h3 className="text-lg font-semibold mb-3">Group → Solo Focus</h3>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-black/30 rounded-lg p-2 text-center">
                      <div className="text-3xl mb-1">👥</div>
                      <div className="text-xs text-gray-500">Before: Group</div>
                      <div className="text-red-400 text-sm font-medium">Score: Low</div>
                    </div>
                    <div className="bg-black/30 rounded-lg p-2 text-center">
                      <div className="text-3xl mb-1">🧍</div>
                      <div className="text-xs text-gray-500">After: Solo</div>
                      <div className="text-green-400 text-sm font-medium">Score: High</div>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm">Don't make them guess who you are.</p>
                </div>

                {/* Case 4: Coffee Shop Scene */}
                <div className="card w-80 flex-shrink-0">
                  <div className="text-sm text-amber-400 font-medium mb-2">AI Generation</div>
                  <h3 className="text-lg font-semibold mb-3">Mirror → Coffee Shop</h3>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-black/30 rounded-lg p-2 text-center">
                      <div className="text-3xl mb-1">🪞</div>
                      <div className="text-xs text-gray-500">Before: Mirror</div>
                      <div className="text-red-400 text-sm font-medium">Score: Low</div>
                    </div>
                    <div className="bg-black/30 rounded-lg p-2 text-center">
                      <div className="text-3xl mb-1">☕</div>
                      <div className="text-xs text-gray-500">After: Café</div>
                      <div className="text-green-400 text-sm font-medium">Score: High</div>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm">Showcase a lifestyle, not just a face.</p>
                </div>

                {/* Case 5: Outdoor Hiking */}
                <div className="card w-80 flex-shrink-0">
                  <div className="text-sm text-amber-400 font-medium mb-2">AI Generation</div>
                  <h3 className="text-lg font-semibold mb-3">Indoor → Adventure</h3>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-black/30 rounded-lg p-2 text-center">
                      <div className="text-3xl mb-1">🏠</div>
                      <div className="text-xs text-gray-500">Before: Indoor</div>
                      <div className="text-red-400 text-sm font-medium">Score: Low</div>
                    </div>
                    <div className="bg-black/30 rounded-lg p-2 text-center">
                      <div className="text-3xl mb-1">🥾</div>
                      <div className="text-xs text-gray-500">After: Hiking</div>
                      <div className="text-green-400 text-sm font-medium">Score: High</div>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm">Outdoor photos imply an active life.</p>
                </div>

                {/* Case 6: With Dog */}
                <div className="card w-80 flex-shrink-0">
                  <div className="text-sm text-amber-400 font-medium mb-2">AI Generation</div>
                  <h3 className="text-lg font-semibold mb-3">Solo → With Dog</h3>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-black/30 rounded-lg p-2 text-center">
                      <div className="text-3xl mb-1">🧍</div>
                      <div className="text-xs text-gray-500">Before: Solo</div>
                      <div className="text-red-400 text-sm font-medium">Score: Low</div>
                    </div>
                    <div className="bg-black/30 rounded-lg p-2 text-center">
                      <div className="text-3xl mb-1">🐕</div>
                      <div className="text-xs text-gray-500">After: With Dog</div>
                      <div className="text-green-400 text-sm font-medium">Score: High</div>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm">Pets dramatically increase engagement.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Scenes */}
      <section className="section bg-black/30">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="glow rounded-2xl overflow-hidden">
              <Image
                src="/images/scenes.png"
                alt="AI Generated Dating Photo Scenes"
                width={600}
                height={400}
                className="rounded-2xl"
              />
            </div>
            <div>
              <h2 className="mb-6">Natural Scenes, Real Results</h2>
              <p className="text-gray-300 text-lg mb-6">
                No photographer needed. Generate authentic photos in settings that match your lifestyle.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { scene: "Coffee Shop", icon: "☕", desc: "Warm & Inviting" },
                  { scene: "Outdoor Hiking", icon: "🥾", desc: "Active Lifestyle" },
                  { scene: "With Your Dog", icon: "🐕", desc: "Trust Signal" },
                  { scene: "Bookstore", icon: "📚", desc: "Intellectual" },
                ].map((item, i) => (
                  <div key={i} className="card text-center py-4">
                    <span className="text-2xl block mb-1">{item.icon}</span>
                    <span className="text-white font-medium">{item.scene}</span>
                    <span className="text-gray-500 text-xs block">{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="mb-4">Informed by Research</h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Our analysis is backed by peer-reviewed studies on first impressions and dating behavior.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { source: "Princeton University", study: "Willis & Todorov (2006)", finding: "First impressions form rapidly, often in just 100 milliseconds of exposure to a face." },
              { source: "Cornell University", study: "Hancock & Toma (2009)", finding: "Many dating profile photos are perceived as inaccurate — authenticity matters for long-term success." },
              { source: "Industry Research", study: "Dating App Studies", finding: "Photos with genuine, warm smiles tend to perform better than neutral expressions." },
              { source: "Academic Research", study: "Eye Tracking Studies", finding: "Users focus most of their attention on the first photo — it's your most important asset." },
            ].map((item, i) => (
              <div key={i} className="card">
                <p className="text-purple-400 font-semibold mb-1">{item.source}</p>
                <p className="text-gray-500 text-xs mb-2">{item.study}</p>
                <p className="text-gray-300 text-sm">{item.finding}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 text-sm mt-8">
            *External research is cited for educational context. Individual results may vary based on many factors.
          </p>
        </div>
      </section>

      {/* Pricing CTA */}
      <section id="pricing" className="section bg-black/30">
        <div className="container text-center">
          <h2 className="mb-4">Simple, Transparent Pricing</h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Start free. Upgrade for more photos. No subscriptions, just one-time packs effectively.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <button className="btn-primary text-lg px-8 py-4">
              Start Free Analysis
            </button>
            <Link href="/pricing" className="btn-secondary text-lg px-8 py-4 inline-flex items-center gap-2">
              View Pricing Plans
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="mb-4">Frequently Asked Questions</h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {[
              { q: "Is the photo analysis really free?", a: "Yes. Analyze up to 5 photos for free, no credit card required." },
              { q: "How realistic are the photos?", a: "We prioritize natural skin texture and lighting to avoid the plastic AI look." },
              { q: "Is my data private?", a: "Yes. Enterprise-grade encryption, no third-party sharing, delete anytime." },
              { q: "Which dating apps?", a: "Tinder, Bumble, Hinge, and any platform where first impressions matter." },
              { q: "Refund policy?", a: "7-day satisfaction guarantee on all paid plans." },
              { q: "Vs Photofeeler?", a: "We give instant, objective AI scores based on research, not slow subjective crowdsourcing." },
            ].map((item, i) => (
              <div key={i} className="card">
                <h3 className="text-lg mb-2">{item.q}</h3>
                <p className="text-gray-400">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section bg-black/30">
        <div className="container text-center">
          <h2 className="mb-6">Ready to Improve Your Match Rate?</h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Stop guessing. Get clear, research-based feedback on your photos now.
          </p>
          <button className="btn-primary text-lg px-8 py-4">
            Analyze My Photos Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-800">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Dating Photos</h3>
              <p className="text-gray-400 text-sm mb-4">
                AI-Powered Dating Photo Analysis & Generation. Improve your dating profile with science-backed insights.
              </p>
              <p className="text-gray-500 text-xs">
                Built for people who want better dating photos and clearer feedback.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#features" className="hover:text-white transition">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-white transition">How It Works</a></li>
                <li><Link href="/pricing" className="hover:text-white transition">Pricing</Link></li>
                <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="/privacy" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-white transition">Terms of Service</a></li>
                <li><a href="/refund" className="hover:text-white transition">Refund Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-gray-400 text-sm mb-2">support@datingphotos.ai</p>
              <p className="text-gray-500 text-xs">Response within 24 hours</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
            <p>© 2025 Dating Photos. All rights reserved.</p>
            <p className="mt-2">Dating Photos is an independent product and is not affiliated with Tinder, Bumble, Hinge, or any other dating platform.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

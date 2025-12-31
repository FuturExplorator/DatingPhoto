import Link from "next/link";

export default function PricingPage() {
    return (
        <main className="gradient-bg min-h-screen">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 glass">
                <div className="container flex items-center justify-between py-4">
                    <Link href="/" className="text-xl font-bold text-white">
                        Dating Photos
                    </Link>
                    <div className="hidden md:flex items-center gap-8">
                        <Link href="/#features" className="text-gray-300 hover:text-white transition">Features</Link>
                        <Link href="/#how-it-works" className="text-gray-300 hover:text-white transition">How It Works</Link>
                        <Link href="/pricing" className="text-white transition">Pricing</Link>
                        <Link href="/#faq" className="text-gray-300 hover:text-white transition">FAQ</Link>
                    </div>
                    <button className="btn-primary text-sm py-2 px-4">
                        Get Started Free
                    </button>
                </div>
            </nav>

            {/* Hero */}
            <section className="pt-32 pb-8">
                <div className="container text-center">
                    <h1 className="mb-4">Simple, One-Time Pricing</h1>
                    <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                        No subscriptions. Pay once, use forever. Choose the plan that fits your needs.
                    </p>
                </div>
            </section>

            {/* Pricing Cards */}
            <section className="section pt-8">
                <div className="container">
                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {/* Free Plan */}
                        <div className="pricing-card">
                            <div className="mb-6">
                                <h3 className="text-gray-400 text-sm font-medium mb-2">Free</h3>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-4xl font-bold text-white">$0</span>
                                </div>
                                <p className="text-gray-500 text-sm mt-2">Perfect for trying out</p>
                            </div>

                            <button className="w-full py-3 px-4 rounded-lg bg-white/10 text-white font-medium hover:bg-white/20 transition mb-6">
                                Get Started Free
                            </button>

                            <ul className="feature-list">
                                <li className="included"><span className="check">✓</span> Analyze up to 5 photos</li>
                                <li className="included"><span className="check">✓</span> 2 trial AI generations</li>
                                <li className="included"><span className="check">✓</span> Basic scoring feedback</li>
                                <li className="included"><span className="check">✓</span> Improvement tips</li>
                                <li><span className="cross">×</span> Images include watermark</li>
                                <li><span className="cross">×</span> Limited scene options</li>
                            </ul>
                        </div>

                        {/* Starter Pack */}
                        <div className="pricing-card">
                            <div className="mb-6">
                                <h3 className="text-purple-400 text-sm font-medium mb-2">Starter Pack</h3>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-4xl font-bold text-white">$29.99</span>
                                </div>
                                <p className="text-gray-500 text-sm mt-2">One-time payment</p>
                            </div>

                            <button className="btn-primary w-full mb-6">
                                Get Starter Pack
                            </button>

                            <ul className="feature-list">
                                <li className="included"><span className="check">✓</span> <strong>20 AI photo generations</strong></li>
                                <li className="included"><span className="check">✓</span> Unlimited photo analysis</li>
                                <li className="included"><span className="check">✓</span> 5 scene options</li>
                                <li className="included"><span className="check">✓</span> No watermarks</li>
                                <li className="included"><span className="check">✓</span> High-resolution downloads</li>
                                <li className="included"><span className="check">✓</span> Full scoring report</li>
                                <li className="included"><span className="check">✓</span> Email support</li>
                            </ul>
                        </div>

                        {/* Lifetime - Featured */}
                        <div className="pricing-card featured relative">
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                                    Best Value
                                </span>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-amber-400 text-sm font-medium mb-2">Lifetime</h3>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-4xl font-bold text-white">$49.99</span>
                                </div>
                                <p className="text-gray-500 text-sm mt-2">One-time payment, forever access</p>
                            </div>

                            <button className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 text-white font-medium hover:opacity-90 transition mb-6">
                                Get Lifetime Access
                            </button>

                            <ul className="feature-list">
                                <li className="included"><span className="check">✓</span> <strong>100 AI photo generations</strong></li>
                                <li className="included"><span className="check">✓</span> Unlimited photo analysis</li>
                                <li className="included"><span className="check">✓</span> <strong>All scene options (10+)</strong></li>
                                <li className="included"><span className="check">✓</span> No watermarks</li>
                                <li className="included"><span className="check">✓</span> High-resolution downloads</li>
                                <li className="included"><span className="check">✓</span> Full scoring report</li>
                                <li className="included"><span className="check">✓</span> <strong>Priority processing</strong></li>
                                <li className="included"><span className="check">✓</span> Outfit suggestions</li>
                                <li className="included"><span className="check">✓</span> Regeneration if not satisfied</li>
                                <li className="included"><span className="check">✓</span> Priority email support</li>
                                <li className="included"><span className="check">✓</span> <strong>Future updates included</strong></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Value Proposition */}
            <section className="section pt-0">
                <div className="container">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="text-2xl font-bold mb-4">Why One-Time Pricing?</h2>
                        <p className="text-gray-400 mb-8">
                            Unlike other apps that charge monthly, we believe in simple, fair pricing.
                            Most people don&apos;t need new dating photos every month — you use it once,
                            update your profile, and you&apos;re set. That&apos;s why we offer one-time payments
                            that never expire.
                        </p>
                        <div className="grid md:grid-cols-3 gap-6 text-left">
                            <div className="card">
                                <div className="text-3xl mb-3">💰</div>
                                <h3 className="text-lg font-semibold mb-2">No Subscriptions</h3>
                                <p className="text-gray-400 text-sm">Pay once, use forever. No recurring charges, no surprises.</p>
                            </div>
                            <div className="card">
                                <div className="text-3xl mb-3">⏳</div>
                                <h3 className="text-lg font-semibold mb-2">Credits Never Expire</h3>
                                <p className="text-gray-400 text-sm">Use your photo generations whenever you need them. No rush.</p>
                            </div>
                            <div className="card">
                                <div className="text-3xl mb-3">🔄</div>
                                <h3 className="text-lg font-semibold mb-2">Regeneration Included</h3>
                                <p className="text-gray-400 text-sm">Not happy with a result? Regenerate at no extra cost (Lifetime).</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Comparison Table */}
            <section className="section bg-black/30">
                <div className="container">
                    <h2 className="text-center mb-12">Compare Plans</h2>
                    <div className="max-w-4xl mx-auto overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-gray-700">
                                    <th className="py-4 px-4 text-gray-400 font-medium">Feature</th>
                                    <th className="py-4 px-4 text-center">Free</th>
                                    <th className="py-4 px-4 text-center">Starter ($29.99)</th>
                                    <th className="py-4 px-4 text-center text-amber-400">Lifetime ($49.99)</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-300">
                                <tr className="border-b border-gray-800">
                                    <td className="py-3 px-4">Photo Analysis</td>
                                    <td className="py-3 px-4 text-center">5 photos</td>
                                    <td className="py-3 px-4 text-center">Unlimited</td>
                                    <td className="py-3 px-4 text-center">Unlimited</td>
                                </tr>
                                <tr className="border-b border-gray-800">
                                    <td className="py-3 px-4">AI Photo Generations</td>
                                    <td className="py-3 px-4 text-center">2</td>
                                    <td className="py-3 px-4 text-center">20</td>
                                    <td className="py-3 px-4 text-center font-bold">100</td>
                                </tr>
                                <tr className="border-b border-gray-800">
                                    <td className="py-3 px-4">Scene Options</td>
                                    <td className="py-3 px-4 text-center">2</td>
                                    <td className="py-3 px-4 text-center">5</td>
                                    <td className="py-3 px-4 text-center">All (10+)</td>
                                </tr>
                                <tr className="border-b border-gray-800">
                                    <td className="py-3 px-4">Watermark</td>
                                    <td className="py-3 px-4 text-center">Yes</td>
                                    <td className="py-3 px-4 text-center text-green-400">No</td>
                                    <td className="py-3 px-4 text-center text-green-400">No</td>
                                </tr>
                                <tr className="border-b border-gray-800">
                                    <td className="py-3 px-4">Priority Processing</td>
                                    <td className="py-3 px-4 text-center">—</td>
                                    <td className="py-3 px-4 text-center">—</td>
                                    <td className="py-3 px-4 text-center text-green-400">✓</td>
                                </tr>
                                <tr className="border-b border-gray-800">
                                    <td className="py-3 px-4">Outfit Suggestions</td>
                                    <td className="py-3 px-4 text-center">—</td>
                                    <td className="py-3 px-4 text-center">—</td>
                                    <td className="py-3 px-4 text-center text-green-400">✓</td>
                                </tr>
                                <tr className="border-b border-gray-800">
                                    <td className="py-3 px-4">Regeneration Credits</td>
                                    <td className="py-3 px-4 text-center">—</td>
                                    <td className="py-3 px-4 text-center">—</td>
                                    <td className="py-3 px-4 text-center text-green-400">✓</td>
                                </tr>
                                <tr>
                                    <td className="py-3 px-4">Future Updates</td>
                                    <td className="py-3 px-4 text-center">—</td>
                                    <td className="py-3 px-4 text-center">—</td>
                                    <td className="py-3 px-4 text-center text-green-400">✓</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="section">
                <div className="container">
                    <h2 className="text-center mb-12">Pricing FAQ</h2>
                    <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-6">
                        {[
                            { q: "Is this a subscription?", a: "No! All our paid plans are one-time payments. Pay once, use forever." },
                            { q: "Do credits expire?", a: "Never. Your photo generation credits never expire. Use them whenever you need." },
                            { q: "Can I upgrade later?", a: "Yes! If you start with Starter and want more, you can upgrade to Lifetime. We'll credit your previous purchase." },
                            { q: "What payment methods?", a: "We accept all major credit cards, PayPal, and Apple Pay." },
                            { q: "Refund policy?", a: "7-day satisfaction guarantee. If you're not happy, we'll refund you in full." },
                            { q: "What if I need more generations?", a: "You can purchase additional credit packs anytime, or upgrade to Lifetime for the best value." },
                        ].map((item, i) => (
                            <div key={i} className="card">
                                <h3 className="text-base font-semibold mb-2 text-white">{item.q}</h3>
                                <p className="text-gray-400 text-sm">{item.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Guarantee */}
            <section className="section bg-black/30">
                <div className="container text-center">
                    <div className="max-w-2xl mx-auto">
                        <div className="text-5xl mb-4">🛡️</div>
                        <h2 className="text-2xl font-bold mb-4">100% Satisfaction Guarantee</h2>
                        <p className="text-gray-300 mb-6">
                            Not happy with your photos? We offer a full refund within 7 days of purchase — no questions asked.
                            We want you to be confident in your purchase.
                        </p>
                        <button className="btn-primary">
                            Get Started Free
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 border-t border-gray-800">
                <div className="container">
                    <div className="grid md:grid-cols-4 gap-8">
                        <div>
                            <h3 className="text-xl font-bold mb-4">Dating Photos</h3>
                            <p className="text-gray-400 text-sm">
                                AI-Powered Dating Photo Analysis & Generation
                            </p>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Product</h4>
                            <ul className="space-y-2 text-gray-400 text-sm">
                                <li><Link href="/#features" className="hover:text-white">Features</Link></li>
                                <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
                                <li><Link href="/#faq" className="hover:text-white">FAQ</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Legal</h4>
                            <ul className="space-y-2 text-gray-400 text-sm">
                                <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
                                <li><a href="/terms" className="hover:text-white">Terms of Service</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Contact</h4>
                            <p className="text-gray-400 text-sm">support@datingphotos.ai</p>
                        </div>
                    </div>
                    <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
                        <p>© 2025 Dating Photos. All rights reserved.</p>
                        <p className="mt-2">Dating Photos is not affiliated with Tinder, Bumble, Hinge, or any other dating platform.</p>
                    </div>
                </div>
            </footer>
        </main>
    );
}

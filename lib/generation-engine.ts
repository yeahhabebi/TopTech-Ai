// Template-based code generation engine
// Analyzes prompts via keyword matching and composes React + Tailwind components

interface GenerationResult {
  code: string
  templateUsed: string
  description: string
}

const TEMPLATES = {
  landing: {
    keywords: ['landing', 'homepage', 'hero', 'saas', 'startup', 'launch', 'marketing', 'product'],
    generate: (prompt: string) => ({
      templateUsed: 'Landing Page',
      description: `Landing page generated from: "${prompt}"`,
      code: `export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-800">
        <div className="text-xl font-bold text-blue-400">Brand</div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm text-gray-400 hover:text-white transition">Features</a>
          <a href="#pricing" className="text-sm text-gray-400 hover:text-white transition">Pricing</a>
          <a href="#about" className="text-sm text-gray-400 hover:text-white transition">About</a>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-sm text-gray-300 hover:text-white px-4 py-2">Sign In</button>
          <button className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition">Get Started</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center text-center px-6 py-24 md:py-32">
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-6">Now in Beta</span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight max-w-4xl leading-tight">
          Build Something <span className="text-blue-400">Amazing</span> Today
        </h1>
        <p className="mt-6 text-lg text-gray-400 max-w-2xl leading-relaxed">
          The all-in-one platform that helps you ship products faster. Powered by modern technology and designed for developers who care about quality.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-10">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-sm font-medium transition">
            Start Free Trial
          </button>
          <button className="border border-gray-700 hover:border-gray-600 text-gray-300 px-8 py-3 rounded-lg text-sm transition">
            View Demo
          </button>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-24 border-t border-gray-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Everything you need</h2>
            <p className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto">Powerful features built for modern teams and workflows.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Lightning Fast", desc: "Built with performance in mind. Every millisecond counts.", icon: "⚡" },
              { title: "Secure by Default", desc: "Enterprise-grade security with zero configuration needed.", icon: "🔒" },
              { title: "Scale Effortlessly", desc: "From prototype to production with seamless scaling.", icon: "📈" },
            ].map((f, i) => (
              <div key={i} className="p-6 rounded-xl border border-gray-800 bg-gray-900/50 hover:border-gray-700 transition">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 border-t border-gray-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to get started?</h2>
          <p className="mt-4 text-gray-400 text-lg">Join thousands of developers building better products.</p>
          <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-sm font-medium transition">
            Start Building Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-500">Built with React + Tailwind CSS</div>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Terms</a>
            <a href="#" className="hover:text-white transition">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}`,
    }),
  },

  portfolio: {
    keywords: ['portfolio', 'personal', 'resume', 'cv', 'about me', 'developer', 'designer'],
    generate: (prompt: string) => ({
      templateUsed: 'Portfolio',
      description: `Portfolio page generated from: "${prompt}"`,
      code: `export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <header className="flex items-center justify-between px-8 py-6">
        <div className="text-lg font-bold">John Doe</div>
        <nav className="hidden md:flex gap-6 text-sm text-gray-400">
          <a href="#about" className="hover:text-white transition">About</a>
          <a href="#work" className="hover:text-white transition">Work</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-24">
        <section id="about" className="mb-24">
          <p className="text-blue-400 text-sm font-medium mb-4">Hello, I'm</p>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">John Doe</h1>
          <p className="text-xl text-gray-400 leading-relaxed max-w-2xl">
            A full-stack developer passionate about creating beautiful, functional web experiences. I specialize in React, TypeScript, and modern CSS.
          </p>
          <div className="flex gap-4 mt-8">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm transition">View My Work</button>
            <button className="border border-gray-700 hover:border-gray-600 text-gray-300 px-6 py-2.5 rounded-lg text-sm transition">Download CV</button>
          </div>
        </section>

        <section id="work" className="mb-24">
          <h2 className="text-2xl font-bold mb-8">Selected Work</h2>
          <div className="grid gap-6">
            {[
              { title: "E-Commerce Platform", tech: "Next.js, Stripe, Tailwind", year: "2025" },
              { title: "SaaS Dashboard", tech: "React, D3.js, TypeScript", year: "2024" },
              { title: "Mobile Banking App", tech: "React Native, Node.js", year: "2024" },
            ].map((p, i) => (
              <div key={i} className="flex items-center justify-between p-6 rounded-xl border border-gray-800 hover:border-gray-700 transition group cursor-pointer">
                <div>
                  <h3 className="font-semibold group-hover:text-blue-400 transition">{p.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{p.tech}</p>
                </div>
                <span className="text-sm text-gray-600">{p.year}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="contact">
          <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
          <p className="text-gray-400 mb-6">Interested in working together? Let's chat.</p>
          <a href="mailto:hello@johndoe.com" className="text-blue-400 hover:text-blue-300 text-lg transition">hello@johndoe.com</a>
        </section>
      </main>
    </div>
  );
}`,
    }),
  },

  blog: {
    keywords: ['blog', 'article', 'post', 'news', 'magazine', 'content', 'writing'],
    generate: (prompt: string) => ({
      templateUsed: 'Blog',
      description: `Blog layout generated from: "${prompt}"`,
      code: `export default function BlogPage() {
  const posts = [
    { title: "Getting Started with React 19", excerpt: "Learn about the latest features in React 19, including Server Components and the new compiler.", date: "Jan 15, 2026", tag: "React" },
    { title: "Tailwind CSS v4 Deep Dive", excerpt: "Exploring the new engine, configuration changes, and performance improvements in Tailwind CSS v4.", date: "Jan 10, 2026", tag: "CSS" },
    { title: "Building AI-Powered Apps", excerpt: "A practical guide to integrating AI into your web applications using modern tools and APIs.", date: "Jan 5, 2026", tag: "AI" },
    { title: "TypeScript Best Practices", excerpt: "Common patterns, tips, and tricks for writing better TypeScript code in large codebases.", date: "Dec 28, 2025", tag: "TypeScript" },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <header className="border-b border-gray-800 px-6 py-5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold">The Blog</h1>
          <nav className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition">Articles</a>
            <a href="#" className="hover:text-white transition">Tags</a>
            <a href="#" className="hover:text-white transition">About</a>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-2">Latest Articles</h2>
          <p className="text-gray-400">Thoughts on development, design, and technology.</p>
        </div>

        <div className="grid gap-8">
          {posts.map((post, i) => (
            <article key={i} className="group cursor-pointer p-6 -mx-6 rounded-xl hover:bg-gray-900/50 transition">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400">{post.tag}</span>
                <span className="text-xs text-gray-500">{post.date}</span>
              </div>
              <h3 className="text-xl font-semibold group-hover:text-blue-400 transition">{post.title}</h3>
              <p className="mt-2 text-gray-400 leading-relaxed">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}`,
    }),
  },

  ecommerce: {
    keywords: ['ecommerce', 'e-commerce', 'shop', 'store', 'product', 'buy', 'sell', 'cart', 'marketplace'],
    generate: (prompt: string) => ({
      templateUsed: 'E-Commerce',
      description: `E-commerce page generated from: "${prompt}"`,
      code: `export default function StorePage() {
  const products = [
    { name: "Wireless Headphones", price: "$149", category: "Audio", rating: 4.8 },
    { name: "Smart Watch Pro", price: "$299", category: "Wearables", rating: 4.6 },
    { name: "Mechanical Keyboard", price: "$189", category: "Accessories", rating: 4.9 },
    { name: "USB-C Hub", price: "$79", category: "Accessories", rating: 4.5 },
    { name: "Portable Speaker", price: "$99", category: "Audio", rating: 4.7 },
    { name: "Laptop Stand", price: "$59", category: "Accessories", rating: 4.4 },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-800">
        <div className="text-xl font-bold text-blue-400">Store</div>
        <div className="flex items-center gap-6">
          <input type="text" placeholder="Search products..." className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 w-64" />
          <button className="relative text-gray-400 hover:text-white transition">
            <span className="text-sm">Cart (0)</span>
          </button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-3xl font-bold">All Products</h1>
          <p className="text-gray-400 mt-2">Browse our latest collection</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <div key={i} className="group border border-gray-800 rounded-xl overflow-hidden hover:border-gray-700 transition cursor-pointer">
              <div className="aspect-square bg-gray-900 flex items-center justify-center">
                <div className="text-6xl text-gray-700">📦</div>
              </div>
              <div className="p-5">
                <span className="text-xs text-blue-400 font-medium">{product.category}</span>
                <h3 className="mt-1 font-semibold group-hover:text-blue-400 transition">{product.name}</h3>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-lg font-bold">{product.price}</span>
                  <span className="text-xs text-gray-500">★ {product.rating}</span>
                </div>
                <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}`,
    }),
  },

  dashboard: {
    keywords: ['dashboard', 'admin', 'analytics', 'panel', 'stats', 'metrics', 'overview', 'management'],
    generate: (prompt: string) => ({
      templateUsed: 'Dashboard',
      description: `Dashboard generated from: "${prompt}"`,
      code: `export default function Dashboard() {
  const stats = [
    { label: "Total Users", value: "12,847", change: "+12%" },
    { label: "Revenue", value: "$48,290", change: "+8.2%" },
    { label: "Active Now", value: "1,429", change: "+3.1%" },
    { label: "Conversion", value: "3.24%", change: "+0.4%" },
  ];

  const recentActivity = [
    { user: "Alice Chen", action: "Purchased Pro Plan", time: "2 min ago" },
    { user: "Bob Smith", action: "Created new project", time: "15 min ago" },
    { user: "Carol Davis", action: "Exported report", time: "1 hour ago" },
    { user: "Dave Wilson", action: "Updated settings", time: "2 hours ago" },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="flex">
        <aside className="w-64 border-r border-gray-800 min-h-screen p-6 hidden lg:block">
          <div className="text-lg font-bold text-blue-400 mb-8">Dashboard</div>
          <nav className="flex flex-col gap-2">
            {["Overview", "Analytics", "Users", "Products", "Settings"].map((item, i) => (
              <a key={i} href="#" className={\`px-4 py-2 rounded-lg text-sm transition \${i === 0 ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-900'}\`}>
                {item}
              </a>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold">Overview</h1>
            <p className="text-gray-400 text-sm mt-1">Your business at a glance</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, i) => (
              <div key={i} className="p-5 rounded-xl border border-gray-800 bg-gray-900/50">
                <p className="text-sm text-gray-400">{stat.label}</p>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
                <p className="text-xs text-green-400 mt-1">{stat.change}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-gray-800 bg-gray-900/50">
            <div className="p-5 border-b border-gray-800">
              <h2 className="font-semibold">Recent Activity</h2>
            </div>
            <div className="divide-y divide-gray-800">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex items-center justify-between p-5">
                  <div>
                    <p className="text-sm font-medium">{item.user}</p>
                    <p className="text-xs text-gray-500">{item.action}</p>
                  </div>
                  <span className="text-xs text-gray-500">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}`,
    }),
  },

  form: {
    keywords: ['form', 'contact', 'signup', 'register', 'login', 'survey', 'feedback', 'input', 'waitlist'],
    generate: (prompt: string) => ({
      templateUsed: 'Form',
      description: `Form page generated from: "${prompt}"`,
      code: `export default function FormPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">Get in Touch</h1>
          <p className="text-gray-400 mt-2">We'd love to hear from you. Fill out the form below.</p>
        </div>

        <form className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">First Name</label>
              <input type="text" className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition" placeholder="John" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Last Name</label>
              <input type="text" className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition" placeholder="Doe" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
            <input type="email" className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition" placeholder="john@example.com" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
            <select className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 transition">
              <option>General Inquiry</option>
              <option>Technical Support</option>
              <option>Partnership</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
            <textarea rows={4} className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition resize-none" placeholder="Tell us what you're looking for..." />
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg text-sm font-medium transition">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}`,
    }),
  },
}

export function generateFromPrompt(prompt: string): GenerationResult {
  const lowerPrompt = prompt.toLowerCase()

  // Find best matching template
  let bestMatch: keyof typeof TEMPLATES = 'landing'
  let bestScore = 0

  for (const [key, template] of Object.entries(TEMPLATES)) {
    const score = template.keywords.reduce((sum, keyword) => {
      return sum + (lowerPrompt.includes(keyword) ? 1 : 0)
    }, 0)

    if (score > bestScore) {
      bestScore = score
      bestMatch = key as keyof typeof TEMPLATES
    }
  }

  return TEMPLATES[bestMatch].generate(prompt)
}

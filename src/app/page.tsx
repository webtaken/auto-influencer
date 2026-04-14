export default function Home() {
  return (
    <div className="page-gradient">
      <nav className="nav-blur fixed top-0 left-0 right-0 z-50 border-b border-border-light">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="font-display text-lg font-bold tracking-tight">
              Auto<span className="text-accent">Influencer</span>
            </span>
          </div>
          <div className="hidden items-center gap-8 text-sm text-muted md:flex">
            <a href="#platforms" className="transition-colors hover:text-foreground">Platforms</a>
            <a href="#features" className="transition-colors hover:text-foreground">Features</a>
            <a href="#personality" className="transition-colors hover:text-foreground">Personality</a>
            <a href="#metrics" className="transition-colors hover:text-foreground">Metrics</a>
          </div>
          <a
            href="#get-started"
            className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-lg hover:shadow-accent/20"
          >
            Get Started
          </a>
        </div>
      </nav>

      <section className="hero-mesh relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-16">
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="animate-fade-in-up mb-8 inline-flex items-center gap-2.5 rounded-full border border-border bg-white/80 px-5 py-2 text-sm text-muted shadow-sm">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse-soft" />
            Now building — starting with X (Twitter)
          </div>

          <h1 className="animate-fade-in-up delay-100 font-display text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-7xl lg:text-[5.5rem]">
            Your AI Influencer
            <br />
            <span className="text-gradient-warm">Never Sleeps</span>
          </h1>

          <p className="animate-fade-in-up delay-300 mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            Create an autonomous AI agent that posts, adapts, and evolves across every major social platform.
            Set its personality, configure its schedule, and watch your influence compound — on autopilot.
          </p>

          <div className="animate-fade-in-up delay-500 mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#get-started"
              className="group relative inline-flex h-14 items-center justify-center gap-2 rounded-full bg-accent px-8 text-base font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-2xl hover:shadow-accent/20"
            >
              Start for Free
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#features"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-border bg-white px-8 text-base font-medium text-foreground transition-all hover:border-accent/30 hover:shadow-sm"
            >
              See How It Works
            </a>
          </div>

          <div className="animate-fade-in-up delay-700 mt-16 flex flex-wrap items-center justify-center gap-3 text-sm text-muted">
            <span className="mr-1">Available on</span>
            {["X (Twitter)", "Instagram", "TikTok", "LinkedIn", "Facebook", "Pinterest"].map((p) => (
              <span
                key={p}
                className="rounded-full border border-border-light bg-white/60 px-3 py-1 text-xs font-medium text-foreground-secondary"
              >
                {p}
              </span>
            ))}
          </div>
        </div>

        <div className="animate-fade-in delay-800 pointer-events-none absolute bottom-12 left-1/2 -translate-x-1/2">
          <div className="scroll-indicator flex flex-col items-center gap-2 text-muted/60">
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </section>

      <section id="platforms" className="relative px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-widest text-accent">Multi-Platform</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-5xl">
              Every platform.
              <br />
              <span className="text-muted">One AI brain.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted leading-relaxed">
              Each social network has its own algorithm, its own culture, its own rules. AutoInfluencer adapts content strategy per platform — because what works on TikTok dies on LinkedIn.
            </p>
          </div>

          <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "X (Twitter)",
                status: "Active",
                statusColor: "bg-emerald-500",
                color: "bg-foreground",
                textColor: "text-white",
                desc: "Thread-optimized, timing-aware, engagement-loop built in. The starting point.",
                features: ["Thread composition", "Optimal timing", "Hashtag strategy", "Reply engagement"],
              },
              {
                name: "Instagram",
                status: "Planned",
                statusColor: "bg-amber-400",
                color: "bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400",
                textColor: "text-white",
                desc: "Carousel storytelling, Reel hooks, story sequencing for maximum reach.",
                features: ["Carousel design", "Reel strategy", "Story cadence", "Hashtag research"],
              },
              {
                name: "TikTok",
                status: "Planned",
                statusColor: "bg-amber-400",
                color: "bg-foreground",
                textColor: "text-white",
                desc: "Hook-first short-form content with trending audio and duet strategies.",
                features: ["Hook engineering", "Trend surfing", "Sound strategy", "Duets & stitches"],
              },
              {
                name: "LinkedIn",
                status: "Planned",
                statusColor: "bg-amber-400",
                color: "bg-blue-600",
                textColor: "text-white",
                desc: "Long-form thought leadership with professional tone and article formatting.",
                features: ["Article writing", "Professional tone", "Network growth", "Industry insights"],
              },
              {
                name: "Facebook",
                status: "Planned",
                statusColor: "bg-amber-400",
                color: "bg-blue-500",
                textColor: "text-white",
                desc: "Community-optimized, shareable formats built for group engagement.",
                features: ["Community posts", "Group engagement", "Shareable formats", "Event promotion"],
              },
              {
                name: "Pinterest",
                status: "Planned",
                statusColor: "bg-amber-400",
                color: "bg-rose-500",
                textColor: "text-white",
                desc: "Visual pin strategy with board curation and SEO-rich descriptions.",
                features: ["Pin creation", "Board curation", "SEO descriptions", "Trend alignment"],
              },
            ].map((platform, i) => (
              <div
                key={i}
                className="card-elevated group relative overflow-hidden p-7"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${platform.color} ${platform.textColor}`}>
                      <span className="text-sm font-bold font-display">
                        {platform.name === "X (Twitter)" ? "X" : platform.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold">{platform.name}</h3>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className={`h-1.5 w-1.5 rounded-full ${platform.statusColor}`} />
                        <span className="text-xs text-muted">{platform.status}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{platform.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {platform.features.map((f) => (
                    <span key={f} className="rounded-md border border-border-light bg-background-alt px-2 py-0.5 text-xs text-muted">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="relative px-6 py-28">
        <div className="divider" />
        <div className="mx-auto max-w-6xl pt-24">
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-widest text-accent">Core Features</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-5xl">
              Everything you need to
              <br />
              <span className="text-gradient-accent">build influence</span>
            </h2>
          </div>

          <div className="mt-20 grid gap-6 lg:grid-cols-2">
            {[
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                    <line x1="9" y1="9" x2="9.01" y2="9" />
                    <line x1="15" y1="9" x2="15.01" y2="9" />
                  </svg>
                ),
                title: "Personality Engine",
                desc: "Give your AI influencer a personality that fits your brand. Controversial, informative, curious, friendly, provocative — or define your own from scratch.",
                tags: ["Controversial", "Informative", "Curious", "Friendly", "Custom"],
                color: "text-violet",
                bgColor: "bg-violet-soft",
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12,6 12,12 16,14" />
                  </svg>
                ),
                title: "Smart Scheduling",
                desc: "Configure how active your influencer should be. From power-mode posting to casual quality-over-quantity, or define exact schedules with cron expressions.",
                tags: ["Power Mode", "Balanced", "Casual", "Custom Cron"],
                color: "text-teal",
                bgColor: "bg-teal-soft",
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                ),
                title: "Real-Time Metrics",
                desc: "Track likes, reposts, replies, impressions, and engagement rate. Every metric feeds back into the content strategy — the AI gets smarter with every post.",
                tags: ["Likes", "Reposts", "Engagement Rate", "Growth"],
                color: "text-rose",
                bgColor: "bg-rose-soft",
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                  </svg>
                ),
                title: "Algorithm Awareness",
                desc: "Each platform gets its own posting engine. Content is formatted, timed, and structured to work with each algorithm — not against it.",
                tags: ["Platform-Specific", "Timing", "Format", "Reach"],
                color: "text-amber",
                bgColor: "bg-amber-soft",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="card-elevated group p-8"
              >
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${feature.bgColor} ${feature.color} transition-transform group-hover:scale-110`}>
                  {feature.icon}
                </div>
                <h3 className="font-display text-xl font-bold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{feature.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {feature.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-border-light bg-background-alt px-3 py-1 text-xs font-medium text-foreground-secondary">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="personality" className="relative px-6 py-28">
        <div className="divider" />
        <div className="mx-auto max-w-6xl pt-24">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
            <div>
              <span className="text-sm font-medium uppercase tracking-widest text-accent">Personality</span>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-5xl">
                Choose a voice.
                <br />
                <span className="text-muted">Make it yours.</span>
              </h2>
              <p className="mt-6 text-muted leading-relaxed">
                Your AI influencer isn&apos;t a generic content bot. It has a personality — one you define.
                Every post, every reply, every thread reflects the voice you chose.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  { label: "Controversial", emoji: "🔥", color: "border-rose/30 bg-rose-soft text-rose" },
                  { label: "Informative", emoji: "📚", color: "border-teal/30 bg-teal-soft text-teal" },
                  { label: "Curious", emoji: "🔍", color: "border-violet/30 bg-violet-soft text-violet" },
                  { label: "Friendly", emoji: "😊", color: "border-amber/30 bg-amber-soft text-amber" },
                  { label: "Provocative", emoji: "⚡", color: "border-accent/30 bg-accent-soft text-accent" },
                  { label: "Custom", emoji: "✨", color: "border-border bg-background-alt text-foreground-secondary" },
                ].map((p) => (
                  <div
                    key={p.label}
                    className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all hover:shadow-md cursor-default ${p.color}`}
                  >
                    <span>{p.emoji}</span>
                    {p.label}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-full space-y-4">
                <div className="card-elevated p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-8 w-8 rounded-full bg-foreground" />
                    <div>
                      <div className="text-sm font-bold">@AIInfluencer</div>
                      <div className="text-xs text-muted">Controversial mode</div>
                    </div>
                    <div className="ml-auto rounded-full border border-border px-3 py-0.5 text-xs text-muted">
                      2h ago
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-foreground-secondary">
                    Unpopular opinion: most &quot;AI tools&quot; are just wrappers around GPT. The real moat isn&apos;t the model — it&apos;s the data flywheel you build around it.
                  </p>
                  <p className="text-sm leading-relaxed text-foreground-secondary mt-2">
                    Here&apos;s why most startups in this space will be commoditized within 18 months. A thread 🧵
                  </p>
                  <div className="mt-4 flex items-center gap-6 text-xs text-muted">
                    <span className="flex items-center gap-1">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
                      2.4K
                    </span>
                    <span className="flex items-center gap-1">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 1l4 4-4 4" /><path d="M3 11V9a4 4 0 0 1 4-4h14" /><path d="M7 23l-4-4 4-4" /><path d="M21 13v2a4 4 0 0 1-4 4H3" /></svg>
                      892
                    </span>
                    <span className="flex items-center gap-1">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                      341
                    </span>
                  </div>
                </div>

                <div className="card-elevated p-5 opacity-60">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-8 w-8 rounded-full bg-teal" />
                    <div>
                      <div className="text-sm font-bold">@AIInfluencer</div>
                      <div className="text-xs text-muted">Informative mode</div>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-foreground-secondary">
                    TIL: The average engagement rate on LinkedIn is 0.54% — but posts published in the first 60 minutes of the workday see 3x more reach. Timing is everything.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="metrics" className="relative px-6 py-28">
        <div className="divider" />
        <div className="mx-auto max-w-6xl pt-24">
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-widest text-accent">Evolution</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-5xl">
              It gets smarter
              <br />
              <span className="text-muted">with every post</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted leading-relaxed">
              AutoInfluencer tracks performance metrics in real time and feeds them back into the content strategy.
              The more it posts, the better it gets.
            </p>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            <div className="card-elevated p-7 lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-lg font-bold">Performance Overview</h3>
                <span className="text-xs text-muted">Last 30 days</span>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { label: "Engagement Rate", value: "4.8%", change: "+1.2%", bar: 72, color: "bg-accent" },
                  { label: "Avg. Likes", value: "1.2K", change: "+340", bar: 58, color: "bg-teal" },
                  { label: "Reposts", value: "892", change: "+127", bar: 45, color: "bg-violet" },
                ].map((m) => (
                  <div key={m.label} className="space-y-3">
                    <div className="flex items-end justify-between">
                      <span className="text-xs text-muted">{m.label}</span>
                      <span className="text-xs font-medium text-emerald-600">{m.change}</span>
                    </div>
                    <div className="text-2xl font-display font-bold">{m.value}</div>
                    <div className="h-2 rounded-full bg-background-alt overflow-hidden">
                      <div
                        className={`h-full rounded-full ${m.color}`}
                        style={{ width: `${m.bar}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-border-light pt-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium">Best Performing Content</span>
                  <span className="text-xs text-muted">AI-optimized</span>
                </div>
                <div className="space-y-3">
                  {[
                    { type: "Thread", topic: "Why most AI startups will fail", engagement: "12.4K", color: "bg-accent-soft text-accent" },
                    { type: "Hot Take", topic: "The data flywheel moat", engagement: "8.9K", color: "bg-rose-soft text-rose" },
                    { type: "Analysis", topic: "LLM pricing war breakdown", engagement: "6.2K", color: "bg-teal-soft text-teal" },
                  ].map((post) => (
                    <div key={post.topic} className="flex items-center gap-3 rounded-lg border border-border-light bg-background-alt px-4 py-3">
                      <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${post.color}`}>
                        {post.type}
                      </span>
                      <span className="text-sm text-foreground-secondary flex-1">{post.topic}</span>
                      <span className="text-sm font-semibold">{post.engagement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="card-elevated p-7">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="23,6 13.5,15.5 8.5,10.5 1,18" />
                      <polyline points="17,6 23,6 23,12" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-bold">Follower Growth</div>
                    <div className="text-xs text-muted">This month</div>
                  </div>
                </div>
                <div className="text-3xl font-display font-bold">+2,847</div>
                <div className="mt-1 text-sm text-emerald-600 font-medium">+18.3% vs last month</div>
              </div>

              <div className="card-elevated p-7">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-soft text-violet">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12,6 12,12 16,14" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-bold">Best Post Time</div>
                    <div className="text-xs text-muted">AI-detected</div>
                  </div>
                </div>
                <div className="text-3xl font-display font-bold">9:42 AM</div>
                <div className="mt-1 text-sm text-muted">Tuesday &amp; Thursday</div>
              </div>

              <div className="card-elevated p-7">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20V10" />
                      <path d="M18 20V4" />
                      <path d="M6 20v-4" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-bold">Content Quality</div>
                    <div className="text-xs text-muted">AI score</div>
                  </div>
                </div>
                <div className="text-3xl font-display font-bold">92<span className="text-lg text-muted">/100</span></div>
                <div className="mt-1 text-sm text-emerald-600 font-medium">Top 5% of AI content</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="card-elevated relative overflow-hidden p-10 sm:p-16">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-accent/5 via-violet/5 to-transparent rounded-bl-full pointer-events-none" />
            <div className="relative text-center">
              <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
                &ldquo;The best time to start building
                <br />
                <span className="text-gradient-warm">influence was yesterday.&rdquo;</span>
              </h2>
              <p className="mt-6 text-muted leading-relaxed max-w-xl mx-auto">
                The second best time is right now. Set up your AI influencer in minutes, and let it learn, adapt, and grow your audience while you focus on what matters.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="get-started" className="relative px-6 py-28">
        <div className="divider" />
        <div className="mx-auto max-w-3xl pt-24 text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-accent">Get Started</span>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-6xl">
            Launch your
            <br />
            <span className="text-gradient-accent">AI influencer</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted leading-relaxed">
            Three steps. Five minutes. Then it runs forever — learning, posting, evolving. Your influence, automated.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="https://github.com"
              className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-accent px-8 text-base font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-2xl hover:shadow-accent/20"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              View on GitHub
            </a>
            <button className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-border bg-white px-8 text-base font-medium text-foreground transition-all hover:border-accent/30 hover:shadow-sm">
              Read the Docs
            </button>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-3 text-left">
            {[
              { step: "1", title: "Set Personality", desc: "Choose a voice for your AI influencer — or define your own from scratch" },
              { step: "2", title: "Configure Schedule", desc: "Pick a posting cadence: power, balanced, casual, or custom cron timing" },
              { step: "3", title: "Watch It Grow", desc: "Your influencer posts, tracks metrics, adapts, and evolves on autopilot" },
            ].map((item, i) => (
              <div key={i} className="card-elevated p-6">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                  {item.step}
                </span>
                <h4 className="mt-4 font-display font-bold">{item.title}</h4>
                <p className="mt-2 text-sm text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border-light px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-white">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="font-display text-sm font-bold">
              Auto<span className="text-accent">Influencer</span>
            </span>
          </div>
          <p className="text-sm text-muted">
            Build influence on autopilot. Starting with X (Twitter).
          </p>
        </div>
      </footer>
    </div>
  );
}

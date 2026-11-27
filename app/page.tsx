              className={`mt-2 text-4xl font-black md:text-5xl ${
                isHalloween ? "text-white" : ""
              }`}
            >
              How Giftly works
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                emoji: "👤",
                title: "Choose who",
                text: "Tell us who you're shopping for.",
              },
              {
                emoji: "💵",
                title: "Set your budget",
                text: "Choose a price range that works for you.",
              },
              {
                emoji: "🎁",
                title: "Discover gifts",
                text: "Get personalized gift recommendations.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className={`rounded-3xl border p-8 shadow-lg ${
                  isHalloween
                    ? "border-purple-900/50 bg-[#15101d]"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="text-4xl">{item.emoji}</div>

                <h3
                  className={`mt-6 text-2xl font-black ${
                    isHalloween ? "text-white" : ""
                  }`}
                >
                  {item.title}
                </h3>

                <p
                  className={`mt-3 leading-7 ${
                    isHalloween ? "text-purple-300" : "text-slate-500"
                  }`}
                >
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className={`border-t px-6 py-14 ${
          isHalloween
            ? "border-purple-900/50 bg-[#050409] text-white"
            : "border-slate-800 bg-slate-950 text-white"
        }`}
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-8 md:flex-row">
            <div>
              <div className="text-2xl font-black">
                {isHalloween ? "🎃" : "🎁"} Gift
                <span
                  className={
                    isHalloween ? "text-orange-500" : "text-pink-500"
                  }
                >
                  ly
                </span>
              </div>

              <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">
                Helping you find thoughtful gifts and exciting mystery
                surprises.
              </p>
            </div>

            <div className="flex flex-wrap gap-10 text-sm text-slate-400">
              <div>
                <div className="mb-3 font-bold text-white">Explore</div>

                <a href="#finder" className="block hover:text-pink-400">
                  Gift Finder
                </a>

                <a
                  href="#mystery"
                  className="mt-2 block hover:text-pink-400"
                >
                  Mystery Gifts
                </a>

                <a
                  href="#rewards"
                  className="mt-2 block hover:text-pink-400"
                >
                  Rewards
                </a>
              </div>

              <div>
                <div className="mb-3 font-bold text-white">Legal</div>

                <a href="/privacy" className="block hover:text-pink-400">
                  Privacy Policy
                </a>

                <a href="/terms" className="mt-2 block hover:text-pink-400">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-slate-800 pt-6 text-xs text-slate-500">
            © 2026 Giftly. All rights reserved.
          </div>
        </div>
      </footer>
    </main>

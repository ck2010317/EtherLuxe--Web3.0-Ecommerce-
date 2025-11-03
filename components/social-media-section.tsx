import { Send, Twitter, BarChart2 } from "lucide-react"

export default function SocialMediaSection() {
  return (
    <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col items-center justify-center space-y-8 text-center">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Join Our Community</h2>
            <p className="mx-auto max-w-[700px] text-gray-300 md:text-xl">
              Connect with us on social media and stay updated with the latest news and developments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl">
            <a
              href="https://t.me/etherluxee"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center p-6 bg-white/10 rounded-lg hover:bg-white/20 transition-colors border border-white/20"
            >
              <Send className="h-12 w-12 mb-4" />
              <h3 className="text-xl font-bold">Telegram</h3>
              <p className="text-sm text-gray-300 mt-2">Join our Telegram channel for instant updates</p>
            </a>

            <a
              href="https://x.com/luxeether"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center p-6 bg-white/10 rounded-lg hover:bg-white/20 transition-colors border border-white/20"
            >
              <Twitter className="h-12 w-12 mb-4" />
              <h3 className="text-xl font-bold">Twitter</h3>
              <p className="text-sm text-gray-300 mt-2">Follow us on Twitter for news and announcements</p>
            </a>

            <a
              href="https://www.dextools.io/app/en/ether/pair-explorer/0xd4eafecfc222ef72246b3145c61d6e65ef021fd8?t=1747201473074"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center p-6 bg-white/10 rounded-lg hover:bg-white/20 transition-colors border border-white/20"
            >
              <BarChart2 className="h-12 w-12 mb-4" />
              <h3 className="text-xl font-bold">Dextools</h3>
              <p className="text-sm text-gray-300 mt-2">Check our token performance on Dextools</p>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

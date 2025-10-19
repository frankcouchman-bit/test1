
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Crown } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

export default function UpgradeModal() {
  const { user, plan } = useAuth()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onMouseLeave = (e) => {
      if (plan === 'pro') return
      if (e.clientY <= 0) setOpen(true)
    }
    const onScroll = () => {
      if (plan === 'pro') return
      if (window.scrollY / (document.body.scrollHeight - window.innerHeight) > 0.6) setOpen(true)
    }
    window.addEventListener('mouseout', onMouseLeave)
    window.addEventListener('scroll', onScroll)
    return () => {
      window.removeEventListener('mouseout', onMouseLeave)
      window.removeEventListener('scroll', onScroll)
    }
  }, [plan])

  if (!open) return null

  return (
    <AnimatePresence>
      <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/60 z-50">
        <motion.div initial={{scale:0.95,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:0.95,opacity:0}}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[92vw] max-w-lg bg-slate-900 border border-white/10 rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <Crown className="w-5 h-5 text-yellow-300" />
            <h3 className="font-bold text-lg">Upgrade to Pro – $24/month</h3>
          </div>
          <p className="text-white/70 mt-2">Get 15 articles/day, unlimited expansions, and the full SEO toolkit.</p>
          <div className="mt-4 flex gap-3">
            <a href="/pricing" className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 font-semibold">See pricing</a>
            <button onClick={() => setOpen(false)} className="px-4 py-2 rounded-xl bg-white/10 border border-white/10">Maybe later</button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

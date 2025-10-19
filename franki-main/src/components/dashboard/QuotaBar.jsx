
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../../hooks/useAuth'

export default function QuotaBar() {
  const { plan, usage, refreshUsage } = useAuth()
  const [percent, setPercent] = useState(0)

  useEffect(() => {
    const used = usage?.articles_today || 0
    const limit = plan === 'pro' ? 15 : 1
    setPercent(Math.min(100, Math.round((used / limit) * 100)))
  }, [usage, plan])

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} className="bg-white/5 border border-white/10 rounded-xl p-4">
      <div className="flex items-center justify-between mb-2 text-sm text-white/70">
        <span>Daily articles</span>
        <span>{usage?.articles_today || 0}/{plan === 'pro' ? 15 : 1}</span>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-purple-500 to-pink-500" style={{ width: percent + '%' }} />
      </div>
      <div className="mt-2 text-xs text-white/60">Tools usage also tracked. <button onClick={refreshUsage} className="underline">Refresh</button></div>
    </motion.div>
  )
}

'use client'

import { useState, useEffect } from 'react'

const features = [
  {
    icon: '⚡',
    title: 'Brza performansa',
    description: 'Next.js omogućava brže učitavanje stranica zahvaljujući server-side renderingu i optimizaciji.'
  },
  {
    icon: '🎨',
    title: 'Moderan dizajn',
    description: 'Tailwind CSS pruža fleksibilne stilove i responsive dizajn za sve uređaje.'
  },
  {
    icon: '📱',
    title: 'Responsive',
    description: 'Sajt se prilagođava svim veličinama ekrana - od mobilnih telefona do desktop računara.'
  },
  {
    icon: '🚀',
    title: 'TypeScript',
    description: 'Tipizirani kod pomaže u sprečavanju grešaka i poboljšava razvojni proces.'
  },
  {
    icon: '🔧',
    title: 'Lako održavanje',
    description: 'Čist kod i modularna arhitektura čine sajt lakim za održavanje i proširivanje.'
  },
  {
    icon: '🌟',
    title: 'SEO optimizovan',
    description: 'Next.js ugrađene optimizacije za pretraživače poboljšavaju vidljivost sajta.'
  }
]

export default function Features() {
  const [visibleCards, setVisibleCards] = useState<number[]>([])

  useEffect(() => {
    const timer = setTimeout(() => {
      features.forEach((_, index) => {
        setTimeout(() => {
          setVisibleCards(prev => [...prev, index])
        }, index * 200)
      })
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Zašto odabrati ovaj sajt?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Kombinacija najnovijih tehnologija i najboljih praksi web razvoja
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 ${
                visibleCards.includes(index) 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


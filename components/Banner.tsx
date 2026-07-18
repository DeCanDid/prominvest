
'use client'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'


interface CardProps {
  img: string
  heading: string
  paragraph: string
  linkPage: string
  linkText: string
  learnMore: string
  learnMoreLink: string
}

export default function Banner({img, heading, paragraph, linkPage, linkText, learnMore, learnMoreLink}: CardProps) {
    return (
        <>
            <section className="relative bg-secondary text-secondary-foreground overflow-hidden">
                <Image
                    src={img}
                    alt=""
                    fill
                    priority
                    className="object"
                />

  
  <div className="absolute inset-0 bg-black/40"></div>

  <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 transform rotate-45 -translate-y-24 -translate-x-24"></div>

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10">
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          {heading}
        </h1>
        <p className="text-lg md:text-xl opacity-90 mb-8 leading-relaxed">
          {paragraph}
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href={linkPage}
            className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            {linkText} <ArrowRight size={20} />
          </Link>
          <Link
            href={learnMoreLink}
            className="inline-flex items-center justify-center gap-2 bg-secondary-foreground/10 text-secondary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-secondary-foreground/20 transition-colors border border-secondary-foreground/20"
          >
            {learnMore}
          </Link>
        </div>
      </div>
    </div>
  </div>
            </section>

        </>
    )
}
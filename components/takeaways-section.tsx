"use client"

import { BookOpen, Heart, Globe, Users, Sparkles, Hand } from "lucide-react"

const takeaways = [
  {
    icon: BookOpen,
    title: "Deep Biblical Foundation",
    description: "Study God's Word in depth and learn how to rightly divide the Scriptures to effectively share the Gospel with others."
  },
  {
    icon: Heart,
    title: "Develop a Heart for the Lost",
    description: "Cultivate a passion for souls and learn to see people through God's eyes with compassion and urgency."
  },
  {
    icon: Globe,
    title: "Cross-Cultural Ministry Skills",
    description: "Learn effective strategies for reaching different cultures, languages, and communities with the message of salvation."
  },
  {
    icon: Users,
    title: "Evangelism & Discipleship Training",
    description: "Master practical techniques for personal evangelism, street preaching, and discipling new believers in their faith journey."
  },
  {
    icon: Sparkles,
    title: "Spiritual Warfare & Prayer",
    description: "Understand the spiritual battles missionaries face and develop a powerful prayer life to overcome every obstacle."
  },
  {
    icon: Hand,
    title: "Ignite Your Calling",
    description: "Discover and confirm your unique calling in God's Kingdom and be equipped to fulfill the Great Commission."
  }
]

export function TakeawaysSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Takeaways
          </span>
          <h3 className="mt-3 text-3xl font-bold text-foreground md:text-4xl text-balance">
            What You&apos;ll Gain from the Missionary Training Camp
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Be equipped with Biblical knowledge, spiritual disciplines, and practical skills to fulfill the Great Commission.
          </p>
        </div>
        
        {/* Cards grid */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {takeaways.map((item, index) => (
            <TakeawayCard 
              key={index}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function TakeawayCard({ 
  icon: Icon, 
  title, 
  description 
}: { 
  icon: React.ElementType
  title: string
  description: string 
}) {
  return (
    <div className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h4 className="text-lg font-semibold text-foreground">{title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  )
}

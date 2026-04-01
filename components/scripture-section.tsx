"use client"

import { BookOpen } from "lucide-react"

const scriptures = [
  {
    reference: "Romans 10:14-15",
    text: "\"How then shall they call on him in whom they have not believed? and how shall they believe in him of whom they have not heard? and how shall they hear without a preacher? And how shall they preach, except they be sent? as it is written, How beautiful are the feet of them that preach the gospel of peace, and bring glad tidings of good things!\""
  },
  {
    reference: "2 Timothy 4:2",
    text: "\"Preach the word; be instant in season, out of season; reprove, rebuke, exhort with all long suffering and doctrine.\""
  },
  {
    reference: "Mark 16:15",
    text: "\"And he said unto them, Go ye into all the world, and preach the gospel to every creature.\""
  },
  {
    reference: "1 Corinthians 1:21",
    text: "\"For after that in the wisdom of God the world by wisdom knew not God, it pleased God by the foolishness of preaching to save them that believe.\""
  },
  {
    reference: "Isaiah 52:7",
    text: "\"How beautiful upon the mountains are the feet of him that bringeth good tidings, that publisheth peace; that bringeth good tidings of good, that publisheth salvation; that saith unto Zion, Thy God reigneth!\""
  },
  {
    reference: "Matthew 28:19-20",
    text: "\"Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost: Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you always, even unto the end of the world.\""
  },
  {
    reference: "Acts 20:24",
    text: "\"But none of these things move me, neither count I my life dear unto myself, so that I might finish my course with joy, and the ministry, which I have received of the Lord Jesus, to testify the gospel of the grace of God.\""
  },
  {
    reference: "1 Corinthians 9:16",
    text: "\"For though I preach the gospel, I have nothing to glory of: for necessity is laid upon me; yea, woe is unto me, if I preach not the gospel!\""
  },
  {
    reference: "Titus 1:3",
    text: "\"But hath in due times manifested his word through preaching, which is committed unto me according to the commandment of God our Saviour.\""
  }
]

export function ScriptureSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center">
          <h3 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
            The Word of God on Preaching
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Scripture reminds us of the power and importance of spreading the Gospel
          </p>
        </div>
        
        {/* Scripture cards grid */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {scriptures.map((scripture, index) => (
            <ScriptureCard 
              key={index}
              reference={scripture.reference}
              text={scripture.text}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function ScriptureCard({ 
  reference, 
  text 
}: { 
  reference: string
  text: string 
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-center gap-2">
        <BookOpen className="h-5 w-5 text-primary" />
        <span className="font-semibold text-primary">{reference}</span>
      </div>
      <p className="mt-4 text-sm italic leading-relaxed text-muted-foreground">{text}</p>
    </div>
  )
}

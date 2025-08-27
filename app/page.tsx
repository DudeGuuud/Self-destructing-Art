"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Skull, Play, Pause, Wallet } from "lucide-react"

interface NFTItem {
  id: string
  title: string
  image: string
  audio?: string
  text: string
  timeLeft: number
  isDestroyed: boolean
  creator: string
}

const mockNFTs: NFTItem[] = [
  {
    id: "1",
    title: "Digital Phantom #001",
    image: "/neon-abstract-digital.png",
    audio: "/audio/ambient-sound.mp3",
    text: "This is an artwork exploring the meaning of digital existence, destined to vanish in the flow of time...",
    timeLeft: 3600,
    isDestroyed: false,
    creator: "Artist A",
  },
  {
    id: "2",
    title: "Time Fragments #042",
    image: "/fragmented-time-concept-art.png",
    audio: "/audio/ethereal-melody.mp3",
    text: "Time flows like sand through fingers, this piece captures the eternal moment...",
    timeLeft: 1800,
    isDestroyed: false,
    creator: "Creator B",
  },
  {
    id: "3",
    title: "Fading Memory",
    image: "/fading-memory-abstract-art.png",
    audio: "/audio/whisper-echo.mp3",
    text: "Memory fades like smoke, eventually dispersing into nothingness...",
    timeLeft: 0,
    isDestroyed: true,
    creator: "Anonymous Artist",
  },
  {
    id: "4",
    title: "Eternal Moment #007",
    image: "/eternal-moment-digital-art.png",
    audio: "/audio/heartbeat.mp3",
    text: "In this moment, eternity and transience converge, creating unique beauty...",
    timeLeft: 7200,
    isDestroyed: false,
    creator: "Time Traveler",
  },
]

function formatTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60
  return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
}

function NFTCard({ nft, isInGraveyard }: { nft: NFTItem; isInGraveyard: boolean }) {
  const [timeLeft, setTimeLeft] = useState(nft.timeLeft)
  const [isPlaying, setIsPlaying] = useState(false)
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null)
  const [showPreview, setShowPreview] = useState(false)

  useEffect(() => {
    if (!isInGraveyard && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => Math.max(0, prev - 1))
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [timeLeft, isInGraveyard])

  useEffect(() => {
    if (nft.audio) {
      const audioElement = new Audio(nft.audio)
      audioElement.loop = true
      setAudio(audioElement)
      return () => {
        audioElement.pause()
        audioElement.src = ""
      }
    }
  }, [nft.audio])

  const toggleAudio = () => {
    if (audio) {
      if (isPlaying) {
        audio.pause()
      } else {
        audio.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  return (
    <Card
      className={`group transition-all duration-300 hover:scale-[1.02] ${
        isInGraveyard
          ? "bg-card/50 border-destructive/30 opacity-70"
          : timeLeft < 300
            ? "pulse-glow border-destructive/50"
            : "hover:border-primary/50 pulse-glow"
      }`}
    >
      <CardContent className="p-4">
        <div className="flex gap-4">
          {/* Left side - Image */}
          <div
            className="relative overflow-hidden rounded-lg cursor-pointer flex-shrink-0"
            onClick={() => setShowPreview(!showPreview)}
          >
            <img
              src={nft.image || "/placeholder.svg"}
              alt={nft.title}
              className={`w-24 h-24 object-cover transition-all duration-300 ${
                isInGraveyard ? "grayscale opacity-60" : "group-hover:scale-110"
              }`}
            />
            {isInGraveyard && (
              <div className="absolute inset-0 bg-destructive/20 flex items-center justify-center">
                <Skull className="h-4 w-4 text-destructive" />
              </div>
            )}
            <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 hover:opacity-100">
              <span className="text-white text-xs font-medium">Preview</span>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1 min-w-0">
                <h3
                  className={`text-base font-bold truncate ${isInGraveyard ? "text-muted-foreground" : "text-foreground"}`}
                >
                  {nft.title}
                </h3>
                <div className="text-xs text-muted-foreground">Creator: {nft.creator}</div>
              </div>
              {isInGraveyard && <Skull className="h-4 w-4 text-destructive flex-shrink-0 ml-2" />}
            </div>



            {/* Description */}
            <p
              className={`text-xs leading-relaxed line-clamp-2 mb-3 ${
                isInGraveyard ? "text-muted-foreground/70" : "text-muted-foreground"
              }`}
            >
              {nft.text}
            </p>

            {/* Bottom row - Timer and Audio */}
            <div className="flex items-center justify-between">
              {isInGraveyard ? (
                <span className="text-destructive text-xs font-medium">Vanished at time's end</span>
              ) : (
                <div className="flex items-center gap-2">
                  <Clock
                    className={`h-3 w-3 ${timeLeft < 300 ? "text-destructive countdown-pulse" : "text-primary"}`}
                  />
                  <span
                    className={`font-mono text-xs font-medium ${
                      timeLeft < 300 ? "text-destructive countdown-pulse" : "text-primary"
                    }`}
                  >
                    {formatTime(timeLeft)}
                  </span>
                </div>
              )}

              {nft.audio && !isInGraveyard && (
                <Button
                  size="sm"
                  variant={isPlaying ? "default" : "outline"}
                  className={`h-8 px-3 transition-all duration-300 ${
                    isPlaying
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30 animate-pulse"
                      : "hover:bg-primary/10 hover:border-primary/50 hover:text-primary"
                  }`}
                  onClick={toggleAudio}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3 w-3 mr-1" />
                      <span className="text-xs font-medium">Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3 mr-1" />
                      <span className="text-xs font-medium">Play</span>
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Preview section - unchanged functionality */}
        {showPreview && (
          <div className="border-t border-border pt-4 mt-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
            <h4 className="font-medium text-sm text-foreground">Full Preview</h4>
            <div className="bg-card/50 rounded-lg p-4 space-y-3">
              <div className="aspect-video rounded overflow-hidden">
                <img src={nft.image || "/placeholder.svg"} alt={nft.title} className="w-full h-full object-cover" />
              </div>
              <div className="text-xs text-muted-foreground">
                <strong>Title:</strong> {nft.title}
              </div>
              <div className="text-xs text-muted-foreground">
                <strong>Description:</strong> {nft.text}
              </div>
              {nft.audio && (
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={toggleAudio}
                    className="h-8 bg-transparent"
                    disabled={isInGraveyard}
                  >
                    {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                    <span className="ml-1 text-xs">{isPlaying ? "Pause" : "Play"} Audio</span>
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default function SelfDestructingArt() {
  const [nfts] = useState<NFTItem[]>(mockNFTs)
  const [activeView, setActiveView] = useState<"alive" | "graveyard">("alive")
  const [isWalletConnected, setIsWalletConnected] = useState(false) // added wallet connection state

  const aliveNFTs = nfts.filter((nft) => !nft.isDestroyed)
  const destroyedNFTs = nfts.filter((nft) => nft.isDestroyed)

  const handleWalletConnect = () => {
    setIsWalletConnected(!isWalletConnected)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Background pattern */}
      <div className="fixed inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, oklch(0.65 0.25 35 / 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, oklch(0.55 0.25 15 / 0.1) 0%, transparent 50%)`,
          }}
        />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-8">
          <div className="absolute top-6 right-6">
            <Button
              onClick={handleWalletConnect}
              variant={isWalletConnected ? "default" : "outline"}
              className={`transition-all duration-300 ${
                isWalletConnected
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                  : "hover:bg-primary/10 hover:border-primary/50"
              }`}
            >
              <Wallet className="h-4 w-4 mr-2" />
              {isWalletConnected ? "Connected" : "Connect Wallet"}
            </Button>
          </div>

          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance">Self-Destructing Art</h1>
            <p className="text-2xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              We all have an expiration date
            </p>
          </div>
        </div>
      </header>

      {/* Navigation bar */}
      <nav className="relative z-10 bg-background/60 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-6 py-6">
          <div className="flex justify-center">
            <div className="relative bg-card/30 backdrop-blur-sm rounded-full p-2 border border-border/50">
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveView("alive")}
                  className={`relative px-8 py-3 rounded-full font-medium transition-all duration-500 overflow-hidden ${
                    activeView === "alive"
                      ? "text-primary bg-primary/10 shadow-lg shadow-primary/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-card/50"
                  }`}
                >
                  {activeView === "alive" && (
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/10 rounded-full animate-pulse" />
                  )}
                  <span className="relative flex items-center gap-2">
                    <div
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        activeView === "alive" ? "bg-primary animate-pulse" : "bg-muted-foreground/50"
                      }`}
                    />
                    Alive Pool
                    <Badge
                      variant="outline"
                      className={`ml-2 transition-all duration-300 ${
                        activeView === "alive" ? "border-primary text-primary" : "border-muted-foreground/30"
                      }`}
                    >
                      {aliveNFTs.length}
                    </Badge>
                  </span>
                </button>

                <button
                  onClick={() => setActiveView("graveyard")}
                  className={`relative px-8 py-3 rounded-full font-medium transition-all duration-500 overflow-hidden ${
                    activeView === "graveyard"
                      ? "text-destructive bg-destructive/10 shadow-lg shadow-destructive/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-card/50"
                  }`}
                >
                  {activeView === "graveyard" && (
                    <div className="absolute inset-0 bg-gradient-to-r from-destructive/20 to-destructive/10 rounded-full animate-pulse" />
                  )}
                  <span className="relative flex items-center gap-2">
                    <Skull
                      className={`w-4 h-4 transition-all duration-300 ${
                        activeView === "graveyard" ? "text-destructive" : "text-muted-foreground/50"
                      }`}
                    />
                    Graveyard
                    <Badge
                      variant="outline"
                      className={`ml-2 transition-all duration-300 ${
                        activeView === "graveyard"
                          ? "border-destructive text-destructive"
                          : "border-muted-foreground/30"
                      }`}
                    >
                      {destroyedNFTs.length}
                    </Badge>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="relative z-10 container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {activeView === "alive" && (
            <section className="animate-in fade-in duration-700">
              <div className="mb-8 text-center">
                <h2 className="text-4xl font-bold text-foreground mb-4">
                  <span className="text-red-500">Alive</span> <span className="text-white">Pool</span>
                </h2>
                <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
                  These artworks still shimmer in the river of time, awaiting their destined end
                </p>
                <div className="mt-6">
                  <Badge variant="outline" className="text-primary border-primary text-lg px-4 py-2">
                    {aliveNFTs.length} artworks alive
                  </Badge>
                </div>
              </div>

              <div className="space-y-4">
                {aliveNFTs.map((nft, index) => (
                  <div
                    key={nft.id}
                    className="animate-in fade-in slide-in-from-bottom-4 duration-500"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <NFTCard nft={nft} isInGraveyard={false} />
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeView === "graveyard" && (
            <section className="animate-in fade-in duration-700">
              <div className="mb-8 text-center">
                <h2 className="text-4xl font-bold text-foreground mb-4">
                  Graveyard <span className="text-destructive">Digital Dust</span>
                </h2>
                <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
                  Time has ended, these once-glorious artworks have turned to digital dust
                </p>
                <div className="mt-6">
                  <Badge variant="outline" className="text-destructive border-destructive text-lg px-4 py-2">
                    {destroyedNFTs.length} artworks vanished
                  </Badge>
                </div>
              </div>

              <div className="space-y-4">
                {destroyedNFTs.map((nft, index) => (
                  <div
                    key={nft.id}
                    className="animate-in fade-in slide-in-from-bottom-4 duration-500"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <NFTCard nft={nft} isInGraveyard={true} />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border bg-background/80 backdrop-blur-sm mt-24">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center text-muted-foreground">
            <p className="text-sm">The eternity of art lies in its transience, fading beauty is true permanence</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

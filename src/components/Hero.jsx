import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"


import car from "../assets/images/car.png"
import smoke from "../assets/videos/smoke_video.mp4"

gsap.registerPlugin(ScrollTrigger)

function Hero() {

  const heroRef = useRef()
  const carRef = useRef()
  const convoyRef = useRef()

  const words = ["WELCOME", "ITZFIZZ"]

  const stats = [
    { value: "58%", text: "Increase in pick up point use", color: "bg-lime-400 text-black" },
    { value: "27%", text: "Increase in pick up point use", color: "bg-zinc-800 text-white" },
    { value: "23%", text: "Decreased in customer phone calls", color: "bg-sky-500 text-black" },
    { value: "40%", text: "Decreased in customer phone calls", color: "bg-orange-500 text-black" }
  ]

  useEffect(() => {

    const ctx = gsap.context(() => {

      const letters = gsap.utils.toArray(".letter")
      const cards = gsap.utils.toArray(".stat-card")

      // TITLE ANIMATION

      gsap.from(letters, {
        opacity: 0,
        y: 80,
        stagger: 0.08,
        duration: 1.2,
        ease: "power3.out"
      })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=2000",
          scrub: true,
          pin: true
        }
      })

      // CAR ENTER

      tl.from(carRef.current, {
        x: -700,
        duration:0.5
      })

      // BOXES REVEAL
      tl.from(cards, {
        opacity: 0,
        x: [-80]
      })

      // MOVE WHOLE CONVOY TO CENTER
      tl.to(convoyRef.current, {
        x: window.innerWidth / 2 - [-310],
        ease: "power1.out"
      })

      //  CAR CONTINUES BUT BOXES STAY
      tl.to(carRef.current, {
        x: window.innerWidth + 800,
        ease: "none"
      })

      // CAR BOUNCE EFFECT
      gsap.to(carRef.current, {
        y: -4,
        repeat: -1,
        yoyo: true,
        duration: 0.15
      })

    }, heroRef)

    return () => ctx.revert()

  }, [])

  return (

    <section
      ref={heroRef}
      className="h-screen bg-black text-white flex flex-col items-center justify-center relative overflow-hidden"
    >

      {/* SMOKE BACKGROUND */}

      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      >
        <source src={smoke} type="video/mp4" />
      </video>


      {/* TITLE */}

      <h1 className="text-7xl font-bold tracking-[18px] flex gap-10 mb-24 z-10 fire-text">
        {words.map((word, i) => (
          <span key={i} className="flex gap-2">

            {word.split("").map((letter, index) => (
              <span key={index} className="letter inline-block">
                {letter}
              </span>
            ))}

          </span>
        ))}

      </h1>

      <div
        ref={convoyRef}
        className="absolute bottom-5 left-[-900px] flex items-end gap-10"
      >

        {stats.map((stat, index) => (

          <div
            key={index}
            className={`stat-card w-[260px] h-[150px] flex flex-col justify-center rounded-2xl shadow-2xl p-6 ${stat.color}`}
          >

            <h2 className="text-4xl font-bold">
              {stat.value}
            </h2>

            <p className="text-sm mt-2 opacity-90">
              {stat.text}
            </p>

          </div>

        ))}

        <img
          ref={carRef}
          src={car}
          alt="car"
          className="w-[650px] bottom-[-27px] relative z-20"
        />

      </div>

    </section>

  )

}

export default Hero
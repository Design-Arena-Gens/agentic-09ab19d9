'use client'

import { useRef, useState } from 'react'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

const slides = [
  {
    title: "How English Literature is Helpful in Daily Life",
    content: [
      "Exploring the Practical Benefits of Literary Studies",
      "Enhancing Communication, Empathy & Critical Thinking"
    ],
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    icon: "📚"
  },
  {
    title: "Enhanced Communication Skills",
    content: [
      "• Expands vocabulary and expression",
      "• Improves writing clarity and style",
      "• Strengthens persuasive abilities",
      "• Develops articulate speech patterns"
    ],
    background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    icon: "💬"
  },
  {
    title: "Critical Thinking & Analysis",
    content: [
      "• Evaluates multiple perspectives",
      "• Analyzes complex situations deeply",
      "• Questions assumptions critically",
      "• Makes informed decisions"
    ],
    background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    icon: "🧠"
  },
  {
    title: "Empathy & Emotional Intelligence",
    content: [
      "• Understands diverse human experiences",
      "• Develops compassion for others",
      "• Navigates social situations better",
      "• Builds stronger relationships"
    ],
    background: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    icon: "❤️"
  },
  {
    title: "Cultural Awareness",
    content: [
      "• Appreciates different cultures",
      "• Understands historical contexts",
      "• Bridges cultural divides",
      "• Promotes tolerance and inclusion"
    ],
    background: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    icon: "🌍"
  },
  {
    title: "Problem-Solving Skills",
    content: [
      "• Recognizes patterns in behavior",
      "• Applies creative solutions",
      "• Learns from character experiences",
      "• Adapts strategies flexibly"
    ],
    background: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
    icon: "🔍"
  },
  {
    title: "Professional Advantages",
    content: [
      "• Excels in business communication",
      "• Crafts compelling presentations",
      "• Understands client needs better",
      "• Leads teams with insight"
    ],
    background: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    icon: "💼"
  },
  {
    title: "Personal Growth",
    content: [
      "• Reflects on life experiences",
      "• Explores personal identity",
      "• Finds meaning and purpose",
      "• Develops self-awareness"
    ],
    background: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
    icon: "🌱"
  },
  {
    title: "Entertainment & Joy",
    content: [
      "• Provides mental escape and relaxation",
      "• Stimulates imagination and creativity",
      "• Offers lifelong learning pleasure",
      "• Creates meaningful leisure time"
    ],
    background: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
    icon: "✨"
  },
  {
    title: "Conclusion",
    content: [
      "English literature enriches every aspect of life",
      "From personal growth to professional success",
      "It's not just academic—it's essential for living fully",
      "Start your literary journey today!"
    ],
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    icon: "🎓"
  }
]

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isGenerating, setIsGenerating] = useState(false)
  const slidesRef = useRef<HTMLDivElement>(null)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const generatePDF = async () => {
    setIsGenerating(true)
    const pdf = new jsPDF('landscape', 'mm', 'a4')
    const slideElements = document.querySelectorAll('.pdf-slide')

    for (let i = 0; i < slideElements.length; i++) {
      const slideElement = slideElements[i] as HTMLElement
      const canvas = await html2canvas(slideElement, {
        scale: 2,
        backgroundColor: null,
        logging: false,
        width: 1024,
        height: 768
      })

      const imgData = canvas.toDataURL('image/jpeg', 0.95)

      if (i > 0) {
        pdf.addPage()
      }

      pdf.addImage(imgData, 'JPEG', 0, 0, 297, 210)
    }

    pdf.save('english-literature-daily-life.pdf')
    setIsGenerating(false)
  }

  return (
    <main style={{ minHeight: '100vh', padding: '20px' }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Presentation View */}
        <div style={{
          position: 'relative',
          background: 'white',
          borderRadius: '16px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          overflow: 'hidden',
          marginBottom: '20px'
        }}>
          <div style={{
            width: '100%',
            height: '600px',
            background: slides[currentSlide].background,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '60px',
            color: 'white',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '72px', marginBottom: '30px' }}>
              {slides[currentSlide].icon}
            </div>
            <h1 style={{
              fontSize: currentSlide === 0 ? '48px' : '42px',
              marginBottom: '40px',
              fontWeight: '700',
              textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
              lineHeight: '1.2'
            }}>
              {slides[currentSlide].title}
            </h1>
            <div style={{
              fontSize: currentSlide === 0 ? '24px' : '22px',
              lineHeight: '1.8',
              textAlign: currentSlide === 0 ? 'center' : 'left',
              maxWidth: '800px',
              textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
            }}>
              {slides[currentSlide].content.map((line, idx) => (
                <div key={idx} style={{ marginBottom: '12px' }}>
                  {line}
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div style={{
            position: 'absolute',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '15px',
            alignItems: 'center'
          }}>
            <button
              onClick={prevSlide}
              style={{
                background: 'rgba(255,255,255,0.9)',
                border: 'none',
                borderRadius: '50%',
                width: '50px',
                height: '50px',
                cursor: 'pointer',
                fontSize: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                transition: 'transform 0.2s'
              }}
            >
              ‹
            </button>
            <span style={{
              background: 'rgba(255,255,255,0.9)',
              padding: '10px 20px',
              borderRadius: '25px',
              fontWeight: '600',
              color: '#333',
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
            }}>
              {currentSlide + 1} / {slides.length}
            </span>
            <button
              onClick={nextSlide}
              style={{
                background: 'rgba(255,255,255,0.9)',
                border: 'none',
                borderRadius: '50%',
                width: '50px',
                height: '50px',
                cursor: 'pointer',
                fontSize: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                transition: 'transform 0.2s'
              }}
            >
              ›
            </button>
          </div>
        </div>

        {/* Download Button */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={generatePDF}
            disabled={isGenerating}
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              padding: '18px 40px',
              borderRadius: '30px',
              fontSize: '18px',
              fontWeight: '600',
              cursor: isGenerating ? 'not-allowed' : 'pointer',
              boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
              transition: 'transform 0.2s',
              opacity: isGenerating ? 0.7 : 1
            }}
          >
            {isGenerating ? 'Generating PDF...' : '📥 Download as PDF'}
          </button>
        </div>

        {/* Hidden slides for PDF generation */}
        <div ref={slidesRef} style={{ position: 'absolute', left: '-9999px' }}>
          {slides.map((slide, idx) => (
            <div
              key={idx}
              className="pdf-slide"
              style={{
                width: '1024px',
                height: '768px',
                background: slide.background,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '80px',
                color: 'white',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '96px', marginBottom: '40px' }}>
                {slide.icon}
              </div>
              <h1 style={{
                fontSize: idx === 0 ? '64px' : '56px',
                marginBottom: '50px',
                fontWeight: '700',
                textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
                lineHeight: '1.2'
              }}>
                {slide.title}
              </h1>
              <div style={{
                fontSize: idx === 0 ? '32px' : '28px',
                lineHeight: '1.8',
                textAlign: idx === 0 ? 'center' : 'left',
                maxWidth: '900px',
                textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
              }}>
                {slide.content.map((line, lineIdx) => (
                  <div key={lineIdx} style={{ marginBottom: '16px' }}>
                    {line}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}

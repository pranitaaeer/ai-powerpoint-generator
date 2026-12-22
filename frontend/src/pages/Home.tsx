
import { useState } from 'react'
import {
  Sparkles,
  Presentation,
  Users,
  ChevronDown,
  WandSparkles,
  LoaderCircle,
  Download,
  AlertCircle,
} from 'lucide-react'

import Sidebar from '../components/layout/Sidebar'
import Navbar from '../components/layout/Navbar'
import TopicInput from '../components/generator/TopicInput'
import ThemeSelector from '../components/generator/ThemeSelector'

import { generatePresentation } from '../services/api'
import type {
  PresentationTheme,
  PresentationRequest,
} from '../types/presentation'

const Home = () => {
  const [activePage, setActivePage] = useState('Dashboard')
  const [topic, setTopic] = useState('')
  const [slideCount, setSlideCount] = useState(8)
  const [audience, setAudience] = useState('College Students')
  const [theme, setTheme] = useState<PresentationTheme>('corporate')

  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleGenerate = async () => {
    if (topic.trim().length < 3 || isGenerating) return

    setIsGenerating(true)
    setError('')
    setSuccess('')

    try {
      const payload: PresentationRequest = {
        topic: topic.trim(),
        slide_count: slideCount,
        audience,
        theme,
      }

      const blob = await generatePresentation(payload)

      if (typeof blob === 'boolean') {
        throw new Error('The server did not return a presentation file.')
      }

      // Create downloadable PowerPoint file
      const fileUrl = window.URL.createObjectURL(blob)

      const link = document.createElement('a')
      link.href = fileUrl
      link.download = `${topic.trim().replace(/[^a-z0-9]/gi, '_').slice(0, 50)}.pptx`

      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      window.setTimeout(() => {
        window.URL.revokeObjectURL(fileUrl)
      }, 1000)

      setSuccess('Your presentation has been generated and downloaded successfully!')

    
} catch (err: unknown) {
  let message = 'Something went wrong. Please try again.'

  const responseData = (
    err as {
      response?: {
        data?: unknown
      }
    }
  )?.response?.data

  if (responseData instanceof Blob) {
    try {
      const errorText = await responseData.text()
      const errorData = JSON.parse(errorText)
      const detail = errorData.detail

      if (Array.isArray(detail)) {
        message = detail
          .map((item: { loc?: string[]; msg?: string }) => {
            return `${item.loc?.join(' → ') || 'Field'}: ${item.msg || 'Invalid value'}`
          })
          .join('\n')
      } else if (typeof detail === 'string') {
        message = detail
      } else if (detail) {
        message = JSON.stringify(detail)
      }
    } catch {
      message = 'Unable to process server error.'
    }
    } else if (err instanceof Error) {
        message = err.message
    }

    console.error('Presentation generation error:', err)
    setError(message)
    } finally {
    setIsGenerating(false)
    }

  }

  return (
    <div className="min-h-screen bg-[#09090F] flex">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="flex-1 min-w-0 bg-[#09090F]">
        <Navbar />

        <div className="dark-generator max-w-6xl mx-auto px-5 md:px-10 py-10">

          {/* Page Heading */}
          <div className="mb-10">
            <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 text-violet-400 px-3 py-1.5 rounded-full text-xs font-semibold mb-4">
              <Sparkles size={14} />
              AI POWERED PRESENTATION MAKER
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Turn your ideas into
              <span className="text-violet-400"> stunning slides.</span>
            </h1>

            <p className="text-gray-400 mt-3 max-w-xl leading-relaxed">
              Create professional presentations in seconds.
              Just enter your topic, customize your preferences,
              and let AI do the work.
            </p>
          </div>

          {/* Main Generator Card */}
          <div className="bg-[#171720] rounded-3xl border border-[#292638] shadow-xl shadow-black/20 p-6 md:p-8 space-y-9">

            <TopicInput
              topic={topic}
              onTopicChange={setTopic}
            />

            {/* Slide Count and Audience */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-200 mb-3">
                  <Presentation size={17} className="text-violet-400" />
                  Number of slides
                </label>

                <div className="relative">
                  <select
                    value={slideCount}
                    onChange={(e) => setSlideCount(Number(e.target.value))}
                    className="w-full appearance-none rounded-xl border border-[#383445] bg-[#22212D] text-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition"
                  >
                    {[3, 5, 8, 10, 12, 15].map((count) => (
                      <option
                        key={count}
                        value={count}
                        className="bg-[#22212D] text-gray-200"
                      >
                        {count} slides
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={18}
                    className="absolute right-4 top-3.5 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-200 mb-3">
                  <Users size={17} className="text-violet-400" />
                  Target audience
                </label>

                <select
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  className="w-full rounded-xl border border-[#383445] bg-[#22212D] text-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition"
                >
                  <option>College Students</option>
                  <option>School Students</option>
                  <option>Business Professionals</option>
                  <option>Developers</option>
                  <option>Teachers and Educators</option>
                  <option>General Audience</option>
                </select>
              </div>

            </div>

            {/* Theme Selector */}
            <div className="border-t border-[#302D3D] pt-7">
              <ThemeSelector
                selectedTheme={theme}
                onThemeChange={setTheme}
              />
            </div>

            {/* Generate Button */}
            <div className="border-t border-[#302D3D] pt-7">

              <button
                type="button"
                onClick={handleGenerate}
                disabled={!topic.trim() || topic.trim().length < 3 || isGenerating}
                className="w-full flex items-center justify-center gap-3 bg-violet-600 hover:bg-violet-500 disabled:bg-[#383445] disabled:text-gray-500 disabled:cursor-not-allowed text-white font-semibold rounded-2xl py-4 shadow-lg shadow-violet-900/20 transition-all"
              >
                {isGenerating ? (
                  <>
                    <LoaderCircle size={20} className="animate-spin" />
                    Generating Presentation...
                  </>
                ) : (
                  <>
                    <WandSparkles size={20} />
                    Generate Presentation
                  </>
                )}
              </button>

              {/* Error Message */}
              {error && (
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
                  <AlertCircle size={18} className="shrink-0 mt-0.5" />
                  <p>{error}</p>
                </div>
              )}

              {/* Success Message */}
              {success && (
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400">
                  <Download size={18} className="shrink-0 mt-0.5" />
                  <p>{success}</p>
                </div>
              )}

              <p className="text-center text-xs text-gray-500 mt-3">
                <Sparkles size={12} className="inline mr-1 text-violet-400" />
                Powered by Gemini AI
              </p>
            </div>

          </div>
        </div>
      </main>
    </div>
  )
}

export default Home

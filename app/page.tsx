'use client'

import { useState } from 'react'

interface PostTemplate {
  id: string
  name: string
  hook: string
  story: string
  tools: string
  cta: string
  hashtags: string[]
}

const templates: PostTemplate[] = [
  {
    id: '1',
    name: 'Fintech App Redesign',
    hook: '💡 What if managing your money felt as simple as checking your social media feed?',
    story: 'We just wrapped up a complete redesign for a fintech app that\'s changing how millennials interact with their finances. The challenge? Take complex financial data and make it feel effortless.\n\nOur approach: Clean UI with breathing room, accessible typography that doesn\'t intimidate, and micro-interactions that guide users naturally through their money journey. We stripped away the noise and kept what matters.\n\nThe result? User testing showed a 40% increase in daily active usage and significantly higher satisfaction scores. Sometimes the best design is the one users don\'t have to think about.',
    tools: 'Built with Figma for prototyping, leveraged AI-assisted design tools for accessibility testing, and iterated based on real user feedback.',
    cta: 'What\'s the most user-friendly finance app you\'ve used? What made it stand out? 💬',
    hashtags: ['#UIUXDesign', '#FintechDesign', '#ProductDesign', '#DesignThinking', '#UserExperience', '#DigitalDesign', '#DesignArena']
  },
  {
    id: '2',
    name: 'Design System Creation',
    hook: '🎨 Building a design system is like composing a symphony - every element needs to harmonize perfectly.',
    story: 'This week, we launched a comprehensive design system for a fast-growing SaaS platform. What started as scattered components and inconsistent patterns transformed into a unified visual language.\n\nThe game-changer? We didn\'t just document colors and fonts - we created a living, breathing system with reusable components, accessibility guidelines, and clear documentation that empowers both designers and developers.\n\nOne developer told us: "For the first time, I can build features without constantly asking what shade of blue to use." That\'s the power of systematic thinking.',
    tools: 'Crafted in Figma with atomic design principles, documented in Storybook, and powered by design tokens that sync across platforms.',
    cta: 'Does your team have a design system? What\'s been your biggest challenge in maintaining consistency? 🤔',
    hashtags: ['#DesignSystems', '#UIUXDesign', '#FigmaDesign', '#ProductDesign', '#DesignOps', '#ComponentLibrary', '#DesignArena', '#WebDesign']
  },
  {
    id: '3',
    name: 'Accessibility-First Redesign',
    hook: '✨ Design isn\'t truly beautiful unless everyone can experience it.',
    story: 'We recently completed an accessibility audit and redesign for an e-learning platform. The stats were eye-opening: over 20% of potential users were struggling with basic navigation.\n\nOur mission became clear - create an inclusive experience without compromising aesthetics. We reimagined the color palette for WCAG AAA compliance, restructured navigation for screen readers, and added keyboard shortcuts that power users now swear by.\n\nThe breakthrough moment? When a visually impaired user told us, "I can finally navigate this on my own." That\'s why we design.',
    tools: 'Used Figma plugins for contrast checking, Adobe XD for prototyping, and AI-powered tools to test various accessibility scenarios before launch.',
    cta: 'How are you incorporating accessibility into your design process? Share your favorite tools or techniques! 🔥',
    hashtags: ['#AccessibleDesign', '#InclusiveDesign', '#A11y', '#UIUXDesign', '#DesignForAll', '#UserExperience', '#DesignArena', '#WebAccessibility']
  },
  {
    id: '4',
    name: 'Brand Identity Refresh',
    hook: '🔥 Your brand isn\'t just a logo - it\'s a feeling, a promise, an experience.',
    story: 'Just unveiled a complete brand refresh for a tech startup moving from Series A to Series B. They needed to evolve from "scrappy startup" to "industry leader" without losing their innovative edge.\n\nThe challenge? Maintaining authenticity while scaling up. We dove deep into their values, interviewed their team, and distilled everything into a visual identity that\'s bold, memorable, and distinctly them.\n\nNew logo, color system, typography, illustration style, and brand voice - all working in harmony. The founder\'s reaction? "You captured what we couldn\'t put into words."',
    tools: 'Designed in Adobe Illustrator, refined in Figma, with AI assistance for generating mood boards and exploring color psychology.',
    cta: 'What brands do you think nailed their visual identity? What makes them memorable to you? 💭',
    hashtags: ['#BrandIdentity', '#GraphicDesign', '#LogoDesign', '#BrandingDesign', '#VisualIdentity', '#DesignArena', '#CreativeDesign', '#StartupBranding']
  },
  {
    id: '5',
    name: 'Mobile-First Dashboard',
    hook: '🧠 The best dashboard is the one that anticipates what you need before you ask.',
    story: 'Shipped a mobile-first analytics dashboard this week for a logistics company. Their team lives on the road, yet their old dashboard was desktop-only. Talk about missing your audience.\n\nWe flipped the script: designed for thumbs first, then scaled up. Progressive disclosure became our mantra - show critical data instantly, hide complexity until needed.\n\nThe magic? Gesture-based navigation, smart data visualization that adapts to screen size, and real-time updates that actually feel real-time. Mobile constraints forced us to prioritize ruthlessly, and the design is stronger for it.',
    tools: 'Prototyped in Figma with auto-layout for responsive behavior, tested on real devices, and used AI tools to generate data visualization variations.',
    cta: 'Mobile-first or desktop-first? What\'s your approach when designing complex interfaces? 📱💻',
    hashtags: ['#MobileDesign', '#DashboardDesign', '#UIUXDesign', '#ResponsiveDesign', '#DataVisualization', '#ProductDesign', '#DesignArena', '#MobileFirst']
  }
]

export default function Home() {
  const [selectedTemplate, setSelectedTemplate] = useState<PostTemplate>(templates[0])
  const [generatedPost, setGeneratedPost] = useState('')
  const [copied, setCopied] = useState(false)

  const generatePost = () => {
    const post = `${selectedTemplate.hook}

${selectedTemplate.story}

${selectedTemplate.tools}

${selectedTemplate.cta}

${selectedTemplate.hashtags.join(' ')}`

    setGeneratedPost(post)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPost)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-3">
            Design Arena
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            LinkedIn Post Generator 🎨✨
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Create engaging design content for your professional network
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Template Selection */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
              Choose Your Story
            </h2>
            <div className="space-y-3">
              {templates.map((template) => (
                <button
                  key={template.id}
                  onClick={() => setSelectedTemplate(template)}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-200 ${
                    selectedTemplate.id === template.id
                      ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg transform scale-105'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  <div className="font-semibold">{template.name}</div>
                  <div className="text-sm mt-1 opacity-90">
                    {template.hook.substring(0, 60)}...
                  </div>
                </button>
              ))}
            </div>

            <button
              onClick={generatePost}
              className="w-full mt-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-6 rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              Generate LinkedIn Post 🚀
            </button>
          </div>

          {/* Generated Post */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                Your Post
              </h2>
              {generatedPost && (
                <button
                  onClick={copyToClipboard}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors duration-200 flex items-center gap-2"
                >
                  {copied ? '✓ Copied!' : '📋 Copy'}
                </button>
              )}
            </div>

            {generatedPost ? (
              <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 h-[calc(100%-4rem)] overflow-y-auto">
                <pre className="whitespace-pre-wrap font-sans text-gray-800 dark:text-gray-200 leading-relaxed">
                  {generatedPost}
                </pre>
              </div>
            ) : (
              <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 h-[calc(100%-4rem)] flex items-center justify-center">
                <p className="text-gray-400 dark:text-gray-500 text-center">
                  Select a template and click "Generate" to create your post 💡
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
          <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">
            Pro Tips for Maximum Engagement 🎯
          </h3>
          <ul className="grid md:grid-cols-2 gap-3 text-gray-600 dark:text-gray-300">
            <li className="flex items-start gap-2">
              <span className="text-purple-500">✓</span>
              <span>Post during business hours (8-10 AM or 12-1 PM)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500">✓</span>
              <span>Add a relevant image or project screenshot</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500">✓</span>
              <span>Engage with comments within the first hour</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500">✓</span>
              <span>Tag team members or clients (with permission)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500">✓</span>
              <span>Keep paragraphs short for mobile readability</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500">✓</span>
              <span>Use line breaks to improve visual flow</span>
            </li>
          </ul>
        </div>
      </div>
    </main>
  )
}

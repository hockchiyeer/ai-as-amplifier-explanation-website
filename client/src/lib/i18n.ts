// Tri-lingual (English · 中文 · Bahasa Melayu) content configuration for the AI Amplifier website.
// - `base.en` and `base.zh` hold the original site content (unchanged).
// - `ms` lives in ./i18n.ms.ts and mirrors `base.en` key-for-key.
// - Interface chrome (step labels, viewer controls, ARIA text) lives in ./i18n.ui.ts.
import { ms } from './i18n.ms';
import { ui } from './i18n.ui';

export type Language = 'en' | 'zh' | 'ms';
export const LANGUAGES: Language[] = ['en', 'zh', 'ms'];

const base = {
  en: {
    // Navigation
    nav: {
      home: 'Home',
      threeEffects: 'Three Effects',
      mirrorPrinciple: 'Mirror Principle',
      aiParadigms: 'AI Paradigms',
      caseStudies: 'Case Studies',
      useCases: 'Use Cases',
      promptingGuide: 'Prompting Guide',
      vibeCoding: 'Vibe Coding',
      strategicInsights: 'Strategy',
      crossModelValidation: 'Validation',
      aiRedTeaming: 'Red Teaming',
      productionObservations: 'Observations',
      aiMoats: 'AI Moats',
      keyTakeaways: 'Takeaways',
      pptShowcase: 'Slides',
      subtractPrinciple: 'Subtract',
      aiJourney: 'Journey',
      language: '中文',
    },

    // Hero Section
    hero: {
      mainHeading: 'AI as an Amplifier, Multiplier, and Compounder',
      subheading: 'How AI magnifies your competitive advantage—or accelerates your strategic mistakes.',
      description:
        "In the age of abundant computing resources, AI doesn't make you smarter. It amplifies what you already do—for better or worse. Learn how to harness AI as a strategic multiplier while avoiding the pitfalls that turn competitive advantages into compounded failures.",
      cta: 'Explore the Three Effects',
    },

    // Three Effects Section
    threeEffects: {
      title: 'The Three Effects of AI Deployment',
      subtitle: 'How AI amplifies, multiplies, and compounds your organizational capabilities',
      amplifier: {
        title: 'The Amplifier Effect',
        icon: '⚡',
        description:
          'AI magnifies every action\'s impact—whether good or bad. A correct strategy produces outsized returns; a flawed strategy accelerates failure. AI doesn\'t create strategy; it exposes and amplifies what\'s already there.',
        keyPoint: 'Faster · Cheaper · More Efficient—in the direction you\'re already heading',
      },
      multiplier: {
        title: 'The Multiplier Effect',
        icon: '✖',
        description:
          'AI multiplies your team\'s output and reach across channels, markets, and skill domains—operating where humans cannot. But when AI goes wrong, it also multiplies errors, misinformation, and poor decisions across the entire organization.',
        keyPoint: '10× the output · 10× the risk if strategy is flawed',
      },
      compounder: {
        title: 'The Compounder Effect',
        icon: '📈',
        description:
          'AI advantages compound over time. Teams building AI systems today gain exponential competitive advantage over rivals still relying on linear human processes. But if built on flawed strategy, AI compounds errors just as relentlessly—pushing organizations toward increasingly costly, irreversible outcomes.',
        keyPoint: 'Exponential advantage or exponential decline—compounding works both ways',
      },
    },

    // Mirror Principle Section
    mirrorPrinciple: {
      title: 'The Mirror Principle',
      subtitle: 'AI Reflects What You Already Are',
      description:
        'AI is a mirror of your organization\'s operating model. It doesn\'t fix weak strategies—it exposes them faster and at greater scale. The same AI system produces radically different outcomes depending on the quality of the strategy it amplifies.',
      rule: 'AI does not repair weak business strategy. It only makes consequences appear faster—for better or worse.',
      inputLabel: 'Input',
      outputLabel: 'Output',
      scenarios: {
        smart: {
          title: 'Smart Organization',
          emoji: '✅',
          label: 'AI Accelerates Success',
          input: 'Clear positioning, sound processes, quality data, good judgment',
          output: 'Faster clarity, accelerated learning, compounding growth',
        },
        mediocre: {
          title: 'Mediocre Organization',
          emoji: '⚠️',
          label: 'AI Copies Mediocrity',
          input: 'Unclear positioning, average processes, mixed data quality',
          output: 'More output, but not necessarily more advantage',
        },
        defective: {
          title: 'Defective Organization',
          emoji: '❌',
          label: 'AI Amplifies Failure',
          input: 'Flawed positioning, broken processes, poor data, weak judgment',
          output: 'Faster failure, amplified waste, compounded internal friction',
        },
      },
    },

    // Two AI Paradigms Section
    aiParadigms: {
      title: 'Two AI Paradigms',
      subtitle: 'Understanding Language Generators vs. Task Executors',
      bestForLabel: 'Best For',
      promptingTipLabel: 'Prompting Tip',
      paradigm1: {
        title: 'Language Generator',
        tools: [
          { name: 'ChatGPT', url: 'https://chatgpt.com' },
          { name: 'Google Gemini', url: 'https://gemini.google.com' },
          { name: 'DeepSeek', url: 'https://www.deepseek.com' },
        ],
        bestFor: [
          'Brainstorming and strategic ideation',
          'Long-form writing: reports, analysis, narrative articles',
          'Interpretation and expansion within long conversation threads',
          'More economical alternative to IDE-embedded agents',
        ],
        promptingTip: 'Detailed, conversational, context-rich prompts → richer, more comprehensive output',
      },
      paradigm2: {
        title: 'Task Executor',
        tools: [
          { name: 'Claude AI', url: 'https://claude.ai' },
          { name: 'Manus AI', url: 'https://manus.im' },
          { name: 'Cursor Agents', url: 'https://cursor.com' },
        ],
        bestFor: [
          'Autonomous execution of multi-step workflows',
          'Coordinating tools, APIs, files, and systems',
          'Programming, automation, and agentic operations',
          'Tasks with clear end states',
        ],
        promptingTip: 'Concise, task-focused, explicit output format → maximizes agent output quality',
      },
    },

    // Case Studies Section
    caseStudies: {
      title: 'Real-World Case Studies',
      subtitle: 'How AI amplifies both success and failure',
      scenarioLabel: 'Scenario',
      outcomeLabel: 'Outcome',
      lessonLabel: 'Core Business Lesson',
      case1: {
        title: 'Case Study #1: Competitive Attack Content × AI Batch Production',
        scenario:
          'A marketing team deployed AI to batch-produce attack-competitor content across LinkedIn and social channels. However, the underlying strategy had already triggered strong industry backlash.',
        outcome:
          'The more content they produced with AI, the more the negative effects amplified. More content ≠ more influence—it became larger-scale damage.',
        lesson: 'If your strategy is already triggering backlash, using AI to produce more content only magnifies the problem tenfold. Wrong direction × faster speed = faster failure.',
      },
      case2: {
        title: 'Case Study #2: Premium Product Meets Negative Brand Association',
        scenario:
          'A high-quality product or executive becomes associated with a negatively perceived brand. AI-generated content then amplifies the wrong signal at massive scale.',
        outcome:
          "The product's strong track record and real customer value cannot overcome the brand association barrier. More AI content = faster rejection from key market segments.",
        lesson:
          'AI content amplifies existing perceptions—both positive and negative. A strong product attached to a weak brand signal will see AI accelerate the rejection, not overcome it.',
      },
    },

    // Business Use Cases
    useCases: {
      title: 'Where AI Creates Leverage',
      subtitle: 'Business functions where AI delivers maximum value',
      sales: {
        title: 'Sales',
        cases: [
          'Customer research and discovery',
          'Call preparation and strategy',
          'Follow-up email drafting',
          'Objection handling and rebuttals',
        ],
      },
      marketing: {
        title: 'Marketing',
        cases: [
          'Message testing and validation',
          'Audience segmentation and targeting',
          'Content variant generation',
          'Campaign ideation and strategy',
        ],
      },
      operations: {
        title: 'Operations',
        cases: [
          'Process documentation and summarization',
          'SOP (Standard Operating Procedure) drafting',
          'Knowledge retrieval and management',
          'Workflow automation and optimization',
        ],
      },
      product: {
        title: 'Product',
        cases: [
          'User feedback integration and analysis',
          'Roadmap assumptions and validation',
          'Feature prioritization and ranking',
          'Product strategy refinement',
        ],
      },
      qa: {
        title: 'QA',
        cases: [
          'Test framework and skeleton generation',
          'Edge case identification',
          'Regression testing strategy',
          'Defect summarization and reporting',
        ],
      },
      competitiveIntelligence: {
        title: 'Competitive Intelligence',
        cases: [
          'Market scanning and monitoring',
          'Scenario planning and forecasting',
          'Competitor positioning analysis',
          'Industry trend identification',
        ],
      },
    },

    // Prompting Guide Section
    promptingGuide: {
      title: 'Strategic Prompting Guide',
      subtitle: 'Eliciting Honest, High-Quality AI Output',
      introduction:
        'The best AI results come from asking the right strategic questions—not just requesting content production. Here\'s how to prompt for genuine insight.',
      keyInsight: 'Request honest, clear strategic judgment from AI—not content production. This is where AI\'s true value emerges.',
      doLabel: '✓ DO',
      dontLabel: "✗ DON'T",
      examples: [
        {
          correct: 'What customer needs are we currently overlooking?',
          incorrect: 'Write a product launch press release',
        },
        {
          correct: 'Which strategic bets have the highest impact-to-investment ratio?',
          incorrect: 'Generate 20 social media posts for our brand',
        },
        {
          correct: 'Where are we most vulnerable to competitive disruption?',
          incorrect: 'Draft attack content against competitors',
        },
        {
          correct: 'Be honest: what are the blind spots in our strategy?',
          incorrect: 'Write 10 email templates for the sales team',
        },
        {
          correct: 'What are the most viable quick-win opportunities in the next 90 days?',
          incorrect: 'Create a Q3 investor newsletter',
        },
      ],
    },

    // Vibe Coding Section
    vibeCoding: {
      title: 'Vibe Coding: AI-Augmented Development',
      subtitle: 'Using AI to amplify coding productivity and quality',
      description:
        'Vibe Coding is the practice of using AI as a collaborative partner to amplify development velocity, code quality, and problem-solving capability. Rather than replacing developers, AI augments their judgment and accelerates their output.',
      usefulTip:
        '**Useful Tip:** Always develop a fully functioning application skeleton using an agentic tool (such as [Manus AI](https://manus.im/) or [Claude AI](https://claude.ai/)), a canvas/AI coding tool ([Google Gemini Canvas](https://gemini.google.com/canvas), [ChatGPT Canvas](https://chatgpt.com/)), or even ask [DeepSeek](https://deepseek.com/) to write a Single Page Application skeleton that is downloadable or runnable on the Web. Then, download the entire application source code to further vibe-code, refactor and expand the application features using different AI models\' IDE plugins or extensions ([Antigravity](https://antigravity.google/), [VS Code MS Copilot](https://github.com/features/copilot), [VS Code Codex Extension](https://openai.com/codex/), etc.). This allows the AI to fully leverage its "Compounding Effect" on a solid foundation, rather than attempting to generate every feature you envision in the absence of sufficient context, data, or system development and design details.',
      principles: {
        "title": "Principles: Build Your Own Capability, Not Just Borrow It",
        "items": [
          {
            "title": "Empower Individuals and Organisations to Build Their Own Prototypes and MVPs",
            "paragraphs": [
              "AI enables individuals, departments and organisations to independently develop their own Prototypes and Minimum Viable Products (MVPs).",
              "Once the initial application has been developed and validated, it should be handed over to professional IT development and maintenance teams for further engineering, security hardening, scalability improvements and remediation of cybersecurity and data security vulnerabilities."
            ],
            "highlight": "🛡️ AI-generated applications should not be deployed directly into production environments without proper engineering reviews and security assessments. The potential financial and operational losses resulting from a cyberattack could far exceed the initial cost savings achieved through AI-assisted development."
          },
          {
            "title": "AI Enablement Does Not Necessarily Build Long-Term Capabilities",
            "paragraphs": [
              "In my view, using AI to generate text, marketing content, images, videos and audio, as well as becoming overly dependent on AI Agents, primarily provides what I call **Borrowed Capability**.",
              "It does not necessarily create capabilities that individuals, departments or organisations can independently own and sustain over the long term.",
              "Consider what might happen if major AI chatbot services experience global outages, increase subscription fees or reduce users' daily token allowances."
            ],
            "highlight": "⚠️ Individuals and organisations that depend heavily on cloud-based AI services would face increased operational costs and potential business continuity risks."
          },
          {
            "title": "Build Own Capability, Not Just Borrow Capability",
            "paragraphs": [
              "Use AI to develop automation programs and software applications that can continue operating independently without requiring continuous access to AI services.",
              "Once properly developed, deployed and maintained, these applications can be reused without incurring recurring AI service charges for their normal operation.",
              "In other words, use AI as a development accelerator to build something that you can own, rather than becoming permanently dependent on the AI service itself."
            ],
            "highlight": "⚙️ WRITE ONCE, RUN EVERYWHERE AND EVERYTIME WITH MINIMUM COST."
          }
        ]
      },
      tools: {
        title: 'Real-World AI Tools in Action',
        bugGenie: {
          name: 'BugGenie AI',
          subtitle: 'Bug Ticket Drafting tool driven by [Google Gemini\'s built-in Canvas feature](https://gemini.google.com/canvas)',
          description: 'Transforms screenshots and supporting artifacts into structured, professional bug reports directly in the browser—no backend or installation required.',
          features: [
            'Driven by [Google Gemini\'s Canvas feature](https://gemini.google.com/canvas) or via [Google AI Studio\'s Build Apps](https://aistudio.google.com/apps) feature',
            'Browser-based—no install, no build step',
            'Accepts screenshots & supporting artifacts',
            'Outputs structured, ready-to-file bug tickets',
          ],
          githubLink: { label: 'Github Source Code', url: 'https://github.com/hockchiyeer/ai-powered-auto-bug-ticket-logger' },
          aiStudioLink: { label: 'Google AI Studio-enabled Application', url: 'https://aistudio.google.com/apps/ce12cbda-aa17-405d-9018-96a8ef249d29?showPreview=true&showAssistant=true' },
          canvasLink: { label: 'Google Gemini Canvas-enabled Application', url: 'https://gemini.google.com/share/5a9916e135f0' },
        },
        agileMaturity: {
          name: 'Agile Maturity Assessment App',
          subtitle: 'Browser-Native Static JavaScript Application',
          description: 'A fully self-contained assessment app that runs by opening index.html—no build step, no package install, no dev server required.',
          features: [
            '100% browser-native—pure HTML, CSS & JS',
            'Zero-dependency: no npm, no bundler, no server',
            'Open index.html directly to run locally',
            'Deployable to GitHub Pages in one step',
          ],
          githubLink: { label: 'Github Source Code', url: 'https://github.com/hockchiyeer/google-ai-studio-generated-agile-maturity-assessment-app' },
          appLink: { label: 'Application', url: 'https://hockchiyeer.github.io/google-ai-studio-generated-agile-maturity-assessment-app' },
          approach: "**Development approach:** converting an Excel-based assessment tool containing macros into a standalone application using DeepSeek, followed by iterative refinement and hardening with other AI models.",
          conversationLink: {
            "label": "DeepSeek development conversations",
            "url": "https://chat.deepseek.com/share/8ckgtd2xyqczu1s9i5"
          },
          demoLink: {
            "label": "Demo app (refined with other AI models)",
            "url": "https://hockchiyeer.github.io/agile-project-maturity-assessment-app/"
          },
          sourceLink: {
            "label": "Open-source code (DeepSeek-initiated project)",
            "url": "https://github.com/hockchiyeer/agile-project-maturity-assessment-app"
          },
        },
        secretariat: {
          "name": "Association Secretariat Management System",
          "subtitle": "HTML & JavaScript Single Page Application",
          "description": "A customised system for the daily administrative operations of a Malaysian Chinese association's secretariat.",
          "approach": "**Development approach:** multiple AI models contributing to development, requirements assessment, refinement and technical debt remediation.",
          "features": [],
          "stages": [
            {
              "title": "ChatGPT – Initial Requirements and Application Development",
              "description": "The project originated from a workshop participant's question about how AI could help a secretariat. I first used ChatGPT to refine my preliminary response on how Vibe Coding could help develop customised tools, then asked it to generate the system.",
              "links": [
                {
                  "label": "ChatGPT conversation",
                  "url": "https://chatgpt.com/share/6b2499a4-83f4-83ec-99c4-8e80a7c60252"
                }
              ]
            },
            {
              "title": "Meta AI – Requirements Gap Assessment and Improvements",
              "description": "Assessed the gaps between the ChatGPT-generated application and actual operational requirements, then made the necessary improvements and corrections.",
              "links": [
                {
                  "label": "Meta AI conversation",
                  "url": "https://www.meta.ai/share/c/no0lprvQut"
                }
              ]
            },
            {
              "title": "Claude AI – Further Assessment, Refinement and Technical Hardening",
              "description": "Evaluated the application generated by ChatGPT and improved by Meta AI, closed remaining gaps and hardened it. The conversations below document the technical debt remediation.",
              "links": [
                {
                  "label": "Claude conversation ①",
                  "url": "https://claude.ai/share/2e6160e3-ed95-4b7a-9d93-e93ee476b4a0"
                },
                {
                  "label": "Claude conversation ②",
                  "url": "https://claude.ai/share/5aff4b54-c47f-4c54-a570-1ab74987af47"
                },
                {
                  "label": "Claude conversation ③",
                  "url": "https://claude.ai/share/7f9d3319-e44d-49d5-bfba-0211dabbb048"
                },
                {
                  "label": "Claude conversation ④",
                  "url": "https://claude.ai/share/55a454f6-5a40-4cef-8634-72a01bc97d6f"
                }
              ]
            }
          ],
          "note": {
            "title": "💡 Multi-Model Development: Cross-Model Collaboration and Continuity",
            "paragraphs": [
              "I used four different email accounts to obtain additional free token allowances.",
              "I transferred the complete conversation history and CLI Command Execution Logs from one AI model to the next, particularly when the previous model had not completed its assigned development tasks.",
              "This allowed a different AI model, despite having no prior knowledge of the project, to understand the previous discussions, development progress and generated code, then continue the outstanding tasks, rather than relying exclusively on a single AI provider or model."
            ]
          },
          "sourceLink": {
            "label": "Final open-source code",
            "url": "https://github.com/hockchiyeer/malaysian-chinese-association-secretariat-management-system"
          }
        },
        swotTows: {
          "name": "SWOT-TOWS Analysis: Strategy Synthesis Engine",
          "subtitle": "Strategy analysis and synthesis application",
          "description": "Supports organisational strategy analysis through two complementary frameworks.",
          "approach": "**Development approach:** Google Gemini Canvas for initial application generation, followed by further refinement and hardening through Google AI Studio.",
          "features": [
            "**SWOT Analysis** identifies Strengths, Weaknesses, Opportunities and Threats",
            "**TOWS Analysis** builds on SWOT findings, connecting internal strengths and weaknesses with external opportunities and threats",
            "Example: leverage strengths to capture external opportunities"
          ],
          "canvasLink": {
            "label": "Initial Gemini Canvas version",
            "url": "https://share.gemini.google/IKCaaxApA5xR"
          },
          "aiStudioLink": {
            "label": "Hardened Google AI Studio version",
            "url": "https://ai.studio/apps/2567c7ce-3835-409b-a37a-508372727390"
          },
          "sourceLink": {
            "label": "Final open-source code",
            "url": "https://github.com/hockchiyeer/swot-tows-analysis-app"
          }
        },
      },
      toolRankings: {
        title: 'AI Tool Rankings for Coding Tasks',
        subtitle: 'Efficiency, accuracy & output quality (personal experience)',
        tools: [
          { rank: 1, name: 'OpenAI Codex - GPT-5.5 Ultra High Thinking', score: '9.0/10', url: 'https://openai.com/codex/' },
          { rank: 2, name: 'Google Antigravity - Claude Sonnet 4.6 High Thinking', score: '7.8/10', url: 'https://antigravity.google/' },
          { rank: 3, name: 'Cursor Agents', score: '6.8/10', url: 'https://cursor.com/agents' },
          { rank: 4, name: 'GitHub Copilot Free - GPT-4.1 mini model', score: '5.8/10', url: 'https://github.com/features/copilot' },
          { rank: 5, name: 'Google Antigravity - Gemini Pro 3.1 High Thinking', score: '5.6/10', url: 'https://antigravity.google/' },
        ],
      },
      closing: {
        "title": "Final Thoughts",
        "paragraphs": [
          "These examples illustrate that AI is not merely a tool for generating text, images, videos or answering questions. It can also help us establish our own software development capabilities.",
          "The real value of AI adoption should be measured not only by how much work AI can perform on our behalf, but by whether we can use it to create reusable, sustainable and independently operable capabilities."
        ],
        "motto": "🚀 Don't just borrow AI capability. Use AI to build your own capability."
      },
    },

    // Strategic Insights Section
    strategicInsights: {
      title: 'The Critical Strategic Question',
      subtitle: 'Reframe competitive advantage through AI capacity reallocation',
      question:
        'If your team completely stopped spending time on reactive tasks—responding to competitor announcements, generating routine reports, managing low-value communications—and redirected that freed capacity to AI-augmented strategic work, what investment opportunities would you pursue?',
      insight:
        'This question is often closer to the real source of competitive advantage than: "How do we respond to our competitor\'s latest product launch?"',
      keyPoint:
        'The real competitive advantage lies not in doing more, but in redirecting human capacity from reactive work to strategic thinking—amplified by AI.',
    },

    // Subtract Principle Section
    subtractPrinciple: {
      title: 'The Subtract Principle',
      subtitle: 'When AI spirals, reset—don\'t amplify',
      description:
        'When an AI trajectory becomes unproductive or misaligned, the solution is not to apply more compute or push harder. Instead, reset to a clean state, switch models, or inject fresh perspective.',
      corePrinciplesLabel: 'Core Principles:',
      principles: [
        'More compute on a flawed trajectory is brute-force in the wrong direction',
        'Reset to clean state when AI output quality degrades',
        'Switch models to gain fresh perspective and approach',
        'Inject human judgment to redirect the trajectory',
        'Recognize when amplification is making things worse, not better',
      ],
    },

    // Key Takeaways Section
    keyTakeaways: {
      title: 'Key Takeaways',
      subtitle: 'Core principles for AI deployment success',
      takeaways: [
        {
          icon: '⚡',
          title: 'AI Is an Amplifier—Direction Matters Most',
          description:
            'AI doesn\'t determine outcome—your strategy does. Correct strategy gets amplified to produce outsized returns. Flawed strategy gets amplified to accelerate failure. Fix direction first.',
        },
        {
          icon: '✖',
          title: 'The Multiplier Works Both Ways',
          description:
            'Every AI deployment is a force multiplier. Mass-producing flawed messaging at scale is not strength—it is weakness at volume. Strategic clarity multiplied by AI is the only path to durable advantage.',
        },
        {
          icon: '📈',
          title: 'The Compounder Rewards Early Movers',
          description:
            'AI advantages compound via data, workflow, and speed moats. Teams building AI systems today create leads that late adopters cannot close—regardless of budget.',
        },
        {
          icon: '◆',
          title: 'Own the Strategy—Use AI to Accelerate',
          description:
            'Generate frameworks, retrieve knowledge, analyze data, and scale execution with AI. But always own the strategic logic, core assumptions, and quality bar yourself.',
        },
        {
          icon: '−',
          title: 'The Subtract Principle: Reset, Not Amplify',
          description:
            'When AI spirals—reset to clean state, switch models, inject fresh perspective. More compute on a flawed trajectory is brute-force in the wrong direction.',
        },
      ],
    },

    // Your AI Journey Section
    aiJourney: {
      title: 'Your AI Journey',
      subtitle: 'Starts here',
      tagline: 'Not by using AI to say more, but by using AI to see more clearly what you are actually doing',
      steps: [
        { step: 1, title: 'Amplify', description: 'the right strategy' },
        { step: 2, title: 'Multiply', description: 'effective execution' },
        { step: 3, title: 'Compound', description: 'competitive advantages' },
      ],
      cta: 'Start your transformation today',
      author: 'Er Hock Chiye | AI Use Case Practitioner',
    },


    // Cross-Model Validation Section
    crossModelValidation: {
      title: 'Cross-Model Validation Workflow',
      subtitle: 'Reducing hallucinations and expanding context with [Google NotebookLM](https://notebooklm.google.com/)',
      description: 'Never stop at a single AI model\'s conclusion. Use the same prompt across multiple models to cross-validate and synthesize deeper insights.',
      steps: [
        { title: 'Establish Baseline', description: 'Build an initial knowledge base by importing PDFs, reports, and data into NotebookLM.' },
        { title: 'Parallel Testing', description: 'Send the identical prompt to multiple models (e.g., [ChatGPT](https://chatgpt.com/), [Gemini](https://gemini.google.com/), [Claude](https://claude.ai/), [DeepSeek](https://deepseek.com/), [Qwen](https://chat.qwen.ai/)).' },
        { title: 'Synthesize & Align', description: 'Export the responses and import them back into NotebookLM to summarize agreements and pinpoint divergence.' },
        { title: 'Final Judgment', description: 'Use the consolidated insights to form a robust strategy—always retaining human accountability.' }
      ]
    },

    // AI Red Teaming Section
    aiRedTeaming: {
      title: 'AI Red Teaming',
      subtitle: 'Let AI play your competitor\'s CEO',
      description: 'Force AI to find the vulnerabilities you are most likely to be exploited on, before your competitors do.',
      questions: [
        'If our top competitor launched an aggressive campaign next quarter, what would be their most destructive angle?',
        'What are the top 3 undefended weaknesses a well-funded rival could exploit right now?',
        'Which market segment is most vulnerable to being poached by a competitor\'s offer?',
        'What are the strategic assumptions we hold that are most likely to be wrong?'
      ]
    },

    // Production Observations Section
    productionObservations: {
      title: '4 Key Observations from AI in Production',
      subtitle: 'Hard-earned lessons from long-term, multi-model AI deployment',
      observations: [
        { title: 'Requirement Drift', description: 'Context fragments over long threads. Models deviate from the initial strategic goal. Always reset to first principles.' },
        { title: 'Not Optimized for Quality', description: 'Models confidently produce flawed logic. Establish explicit human validation for high-stakes decisions.' },
        { title: 'Breadth Without Depth', description: 'AI outputs offer impressive coverage but miss critical edge cases that determine real-world success.' },
        { title: 'The Delegation Trap', description: 'Outsourcing strategy to AI might yield fast results, but speed without accuracy is a liability.' }
      ]
    },

    // AI Moats Section
    aiMoats: {
      title: 'Building Long-Term AI Moats',
      subtitle: 'The compounding effect of early AI adoption',
      description: 'AI advantages compound over time. Early movers build data and workflow moats that late adopters cannot overcome, regardless of budget.',
      timeline: [
        { period: 'Months 1-3', title: 'Adoption', description: 'Deploying tools, building prompt libraries, and capturing early efficiency gains.' },
        { period: 'Months 4-6', title: 'Integration', description: 'AI becomes embedded in core processes. Organizational knowledge begins to compound.' },
        { period: 'Months 7-12', title: 'Systematization', description: 'AI systems feed each other. Customer data refines product strategy; sales data informs marketing.' },
        { period: 'Year 2+', title: 'Compounding', description: 'Exponential data moats and self-reinforcing feedback loops are established.' }
      ]
    },

    // PPTX Showcase (English)
    pptShowcase: {
      title: 'Slide Decks on AI Applications',
      subtitle: 'Bilingual previews and downloads',
      description:
        'Three example slide decks demonstrating how a single AI application framework transfers across testing, politics, and business strategy.',
      conclusionText: 'In the era of increasingly abundant compute, models, and knowledge resources, mastering an AI application framework often allows rapid migration across multiple industries and domains.',
      caseLabel: 'Case',
      caseExample: 'Test Automation → Politics Maneuver → Business Strategy',
      items: [
        {
          id: 'amplifier',
          filename: 'AI_As_Amplifier_Multiplier_Compounder_Chinese_version_35_slides.pptx',
          title: 'AI as Amplifier — Chinese Edition',
          caption: 'In an era of abundant compute, models, and knowledge resources, mastering one AI application framework allows rapid transfer across many industries and domains.',
        },
        {
          id: 'testing',
          filename: 'AI_in_Software_Test_Automation_ByErHockChiye.pptx',
          title: 'AI in Software Test Automation',
          caption: 'Practical applications of AI in software test automation, with an example of framework transfer.',
        },
        {
          id: 'politics',
          filename: 'AI政治策略课程_完整版.pptx',
          title: 'AI Political Strategy Course',
          caption: 'AI application cases and a strategy framework for elections and political-organization mobilization.',
        },
      ],
      preview: 'Preview',
      download: 'Download',
    },


    // Footer
    footer: {
      aboutTitle: 'About This Site',
      aboutText:
        'This educational resource explores how AI amplifies organizational capabilities—for better or worse. The strategic principles presented here are drawn from real-world case studies and best practices in AI deployment.',
      keyTakeaway: 'Key Takeaway',
      keyTakeawayText:
        "AI doesn't make you smarter. It amplifies what you already do. The question isn't whether to use AI—it's whether your strategy is strong enough to be amplified.",
    },
  },

  zh: {
    // Navigation
    nav: {
      home: '首页',
      threeEffects: '三大效应',
      mirrorPrinciple: '镜像原理',
      aiParadigms: 'AI范式',
      caseStudies: '案例研究',
      useCases: '应用场景',
      promptingGuide: '提示指南',
      vibeCoding: '敏捷编码',
      strategicInsights: '战略洞察',
      crossModelValidation: '交叉验证',
      aiRedTeaming: '红队分析',
      productionObservations: '实战观察',
      aiMoats: 'AI 护城河',
      keyTakeaways: '核心要点',
      pptShowcase: '幻灯片',
      subtractPrinciple: '减法原理',
      aiJourney: 'AI 之旅',
      language: 'English',
    },

    // Hero Section
    hero: {
      mainHeading: 'AI 作为放大器、倍增器与复利器',
      subheading: 'AI 如何放大你的竞争优势——或加速你的战略失误。',
      description:
        '在算力充裕的时代，AI 不会让你变得更聪明。它只会放大你已经在做的事——无论好坏。学习如何将 AI 作为战略倍增器，同时避免那些将竞争优势转化为复利失败的陷阱。',
      cta: '探索三大效应',
    },

    // Three Effects Section
    threeEffects: {
      title: 'AI 部署的三大效应',
      subtitle: 'AI 如何放大、倍增并复利你的组织能力',
      amplifier: {
        title: '放大器效应',
        icon: '⚡',
        description:
          'AI 放大每一个行动的影响——无论好坏。正确的战略会产生超额回报；有缺陷的战略则会加速失败。AI 不会创造战略；它只会暴露并放大你原本已有的战略。',
        keyPoint: '更快 · 更便宜 · 更高效——沿着你已经前进的方向',
      },
      multiplier: {
        title: '倍增器效应',
        icon: '✖',
        description:
          'AI 能倍增团队在各渠道、市场和职能领域的有效产出与覆盖范围——在人力无法兼顾之处同时运作。但当 AI 出错时，也会在整个组织中复制错误、错误信息和糟糕的决策。',
        keyPoint: '产出增加 10 倍 · 如果战略有缺陷，风险也增加 10 倍',
      },
      compounder: {
        title: '复利器效应',
        icon: '📈',
        description:
          'AI 带来的优势会随时间复利累积。今天构建 AI 系统的团队，将比仍依赖线性人工流程的竞争对手获得指数级领先优势。但若建立在有缺陷的战略之上，AI 同样会让错误随时间复利累积，把组织推向代价越来越高、越来越难以逆转的结局。',
        keyPoint: '指数级优势或指数级衰退——复利在两个方向都起作用',
      },
    },

    // Mirror Principle Section
    mirrorPrinciple: {
      title: '镜像原理',
      subtitle: 'AI 反映你已有的样子',
      description:
        'AI 是你组织运作模式的一面镜子。它不会修复薄弱的商业战略，它只会让后果更快显现——无论好坏。同样的 AI 系统根据它放大的战略质量而产生截然不同的结果。',
      rule: 'AI 不会修复薄弱的商业战略。它只会让后果更快显现——无论好坏。',
      inputLabel: '输入',
      outputLabel: '产出',
      scenarios: {
        smart: {
          title: '聪慧组织',
          emoji: '✅',
          label: 'AI 加速成功',
          input: '清晰定位、健全流程、优质数据、良好判断',
          output: '更快的清晰度、加速学习、复利增长',
        },
        mediocre: {
          title: '平庸组织',
          emoji: '⚠️',
          label: 'AI 复制平庸',
          input: '模糊定位、平均流程、混合数据质量',
          output: '更多产出，但不一定带来更多优势',
        },
        defective: {
          title: '有缺陷的组织',
          emoji: '❌',
          label: 'AI 放大失败',
          input: '有缺陷的定位、破碎流程、劣质数据、薄弱判断',
          output: '更快失败、放大浪费、复合内部摩擦',
        },
      },
    },

    // Two AI Paradigms Section
    aiParadigms: {
      title: '两种 AI 范式',
      subtitle: '理解语言生成器与任务执行者',
      bestForLabel: '最佳应用场景',
      promptingTipLabel: '提示词技巧',
      paradigm1: {
        title: '语言生成器',
        tools: [
          { name: 'ChatGPT', url: 'https://chatgpt.com' },
          { name: 'Google Gemini', url: 'https://gemini.google.com' },
          { name: 'DeepSeek', url: 'https://www.deepseek.com' },
        ],
        bestFor: [
          '头脑风暴与战略构思',
          '长篇写作：报告、分析、叙述性文章',
          '在长对话线程中进行解读与扩展',
          '比 IDE 内置智能体更经济的替代方案',
        ],
        promptingTip: '详细、对话式、上下文丰富的提示 → 更丰富、更全面的输出',
      },
      paradigm2: {
        title: '任务执行者',
        tools: [
          { name: 'Claude AI', url: 'https://claude.ai' },
          { name: 'Manus AI', url: 'https://manus.im' },
          { name: 'Cursor Agents', url: 'https://cursor.com' },
        ],
        bestFor: [
          '自主执行多步骤工作流',
          '协调工具、API、文件与系统',
          '编程、自动化与智能体操作',
          '具有明确终态的任务',
        ],
        promptingTip: '简洁、聚焦任务、明确输出格式 → 最大化智能体输出质量',
      },
    },

    // Case Studies Section
    caseStudies: {
      title: '真实案例研究',
      subtitle: 'AI 如何放大成功与失败',
      scenarioLabel: '情境',
      outcomeLabel: '后果',
      lessonLabel: '核心商业启示',
      case1: {
        title: '案例研究 #1：竞争对手攻击型内容 × AI 批量生产',
        scenario:
          '某企业营销团队部署 AI，在领英及社交渠道上批量生产攻击竞争对手的内容。而其底层战略本身已经引发了业内的强烈反弹。',
        outcome:
          '他们用 AI 生产得越多，负面效应只会被放大十倍。更多内容不等于更多影响力——而是更大规模的损害。',
        lesson:
          '如果你的战略本就已经引发反弹，用 AI 生产得越多，负面效应只会被放大十倍。方向错误 × 速度更快 = 更快走向失败。',
      },
      case2: {
        title: '案例研究 #2：优质产品遭遇负面品牌联想',
        scenario:
          '一个优质产品或高管与一个负面感知的品牌产生关联。AI 内容会把错误的信号大规模放大。',
        outcome:
          '产品出色的业绩记录和真实的客户价值无法克服品牌联想障碍。更多 AI 内容 = 关键细分群体更快拒绝。',
        lesson:
          'AI 内容放大现有认知——无论积极还是消极。一个强产品附带弱品牌信号将看到 AI 加速拒绝，而不是克服它。',
      },
    },

    // Business Use Cases
    useCases: {
      title: 'AI 创造杠杆的地方',
      subtitle: 'AI 价值最大的业务职能',
      sales: {
        title: '销售',
        cases: [
          '客户调研与发现',
          '通话准备与策略',
          '跟进邮件起草',
          '异议处理与反驳',
        ],
      },
      marketing: {
        title: '市场营销',
        cases: [
          '信息测试与验证',
          '受众细分与定位',
          '内容变体生成',
          '活动创意与策略',
        ],
      },
      operations: {
        title: '运营',
        cases: [
          '流程文档与总结',
          'SOP（标准操作程序）起草',
          '知识检索与管理',
          '工作流自动化与优化',
        ],
      },
      product: {
        title: '产品',
        cases: [
          '用户反馈整合与分析',
          '路线图假设与验证',
          '功能优先级排序',
          '产品战略优化',
        ],
      },
      qa: {
        title: '质量保证',
        cases: [
          '测试框架与骨架生成',
          '边界场景识别',
          '回归测试策略',
          '缺陷总结与报告',
        ],
      },
      competitiveIntelligence: {
        title: '竞争情报',
        cases: [
          '市场扫描与监控',
          '情景规划与预测',
          '竞争对手定位分析',
          '行业趋势识别',
        ],
      },
    },

    // Prompting Guide Section
    promptingGuide: {
      title: '战略提示指南',
      subtitle: '引出诚实、高质量的 AI 输出',
      introduction:
        '最好的 AI 结果来自提出正确的战略问题——而不仅仅是要求内容生产。以下是如何提示以获得真正洞察的方法。',
      keyInsight: '要求 AI 给出诚实、清晰的战略判断——而不是内容生产。这是 AI 真正价值所在。',
      doLabel: '✓ 推荐做法（宜）',
      dontLabel: '✗ 避免做法（忌）',
      examples: [
        {
          correct: '我们目前忽视了哪些客户需求？',
          incorrect: '写一份产品发布新闻稿',
        },
        {
          correct: '哪些战略押注的影响力/投入比最高？',
          incorrect: '为我们的品牌生成 20 条社媒帖文',
        },
        {
          correct: '我们最容易受到竞争颠覆的地方在哪里？',
          incorrect: '为领英起草攻击竞争对手的内容',
        },
        {
          correct: '老实告诉我，我们的战略有哪些盲点。',
          incorrect: '为销售团队制作 10 份邮件模板',
        },
        {
          correct: '未来 90 天内最可行的速赢机会是什么？',
          incorrect: '写我们的 Q3 投资者通讯',
        },
      ],
    },

    // Vibe Coding Section
    vibeCoding: {
      title: '敏捷编码：AI 增强开发',
      subtitle: '使用 AI 放大编码生产力和质量',
      description:
        '敏捷编码是将 AI 作为协作伙伴来放大开发速度、代码质量和问题解决能力的实践。AI 不是替代开发者，而是增强他们的判断力并加速他们的输出。',
      usefulTip:
        '**实用技巧：** 起步时，优先使用AI代理（[Manus AI](https://manus.im/)、[Claude AI](https://claude.ai/)）或Canvas等AI辅助编码工具（[Google Gemini Canvas](https://gemini.google.com/canvas)、[ChatGPT Canvas](https://chatgpt.com/)），甚至干脆让[DeepSeek](https://deepseek.com/)生成可运行的单页应用原型，确保能在网页端直接预览。之后，下载完整源代码，结合本地IDE的各类AI编程助手插件（如 [Microsoft Copilot](https://github.com/features/copilot)、[OpenAI Codex](https://openai.com/codex/)、[Google Antigravity](https://antigravity.google/)等），快速扩展应用功能、以及优化用户体验。这能让AI在一个稳固的基础上充分发挥其“复利效应”（Compounding Effect），而不是在缺乏足够上下文、数据或系统开发设计细节的情况下，尝试生成你所设想的每一个功能。',
      principles: {
        "title": "应用理念与注意事项：Build Own Capability，而不是 Borrow Capability",
        "items": [
          {
            "title": "AI 赋能个人及企业自主开发 Prototype 和 MVP",
            "paragraphs": [
              "AI 让任何公司、部门和个人，都能够直接开发自己的 Prototype（原型）和 Minimum Viable Product（最小可行产品，MVP）。",
              "完成初步开发及验证之后，再交付专业的 IT 开发及维护团队，进一步加固、扩展系统，并修补系统的网络安全及资料安全漏洞。"
            ],
            "highlight": "⚠️ 而不是直接将 AI 生成的应用程序部署到正式环境（Production Environment）。原因很简单：遭受网络攻击所造成的损失，可能远远超过自己使用 AI 开发应用程序所节省下来的成本。"
          },
          {
            "title": "AI 赋能不等于建立自己的长期能力",
            "paragraphs": [
              "我始终认为，让 AI 生成文字、文案、图像、视频和音频等内容，以及过分依赖 AI Agent，都只是**借来的能力（Borrowed Capability）**。",
              "它们不是自己或本身单位／企业能够长期拥有的能力。",
              "试想：如果 AI Chatbot 出现全球性故障、宕机，或提高收费，同时减少赋予用户的日常 Token 使用额度，会发生什么？"
            ],
            "highlight": "⚠️ 那么高度依赖 AI 云端服务的个人和企业，就必须承担更高的成本。"
          },
          {
            "title": "最明智的 AI 应用方法：Build Own Capability，而不是 Borrow Capability",
            "paragraphs": [
              "运用 AI 来编写自动化程序或软件，让这些程序即使脱离 AI，也能够独立运作。",
              "这些程序在完成编写之后，就不需要继续向 AI 商家支付任何费用。",
              "换句话说，让 AI 成为开发加速器，打造自己拥有的东西，而不是永久依赖 AI 服务本身。"
            ],
            "highlight": "🚀 Write Once, Run Everywhere and Everytime with Minimum Cost"
          }
        ]
      },
      tools: {
        title: '实际应用中的 AI 工具',
        bugGenie: {
          name: 'BugGenie AI',
          subtitle: '由 [Google Gemini内置Canvas功能](https://gemini.google.com/canvas) 驱动的程序漏洞报告起草工具',
          description: '将屏幕截图和支持文件转换为结构化的专业错误报告——直接在浏览器中进行，无需后端或安装。',
          features: [
            '由 [Google Gemini的Canvas功能](https://gemini.google.com/canvas) 或通过 [Google AI Studio的Build Apps功能](https://aistudio.google.com/apps) 所驱动',
            '基于浏览器——无需安装、无需构建步骤',
            '接受屏幕截图和支持文件',
            '输出结构化的、可直接提交的错误单据',
          ],
          githubLink: { label: 'Github代码链接', url: 'https://github.com/hockchiyeer/ai-powered-auto-bug-ticket-logger' },
          aiStudioLink: { label: '基于Google AI Studio的应用链接', url: 'https://aistudio.google.com/apps/ce12cbda-aa17-405d-9018-96a8ef249d29?showPreview=true&showAssistant=true' },
          canvasLink: { label: '基于Google Gemini Canvas的应用链接', url: 'https://gemini.google.com/share/5a9916e135f0' },
        },
        agileMaturity: {
          name: '敏捷成熟度评估应用',
          subtitle: '浏览器原生静态 JavaScript 应用',
          description: '一个完全自包含的评估应用，通过打开 index.html 即可运行——无需构建步骤、无需包安装、无需开发服务器。',
          features: [
            '100% 浏览器原生——纯 HTML、CSS 和 JS',
            '零依赖：无 npm、无打包工具、无服务器',
            '直接打开 index.html 即可本地运行',
            '可一步部署到 GitHub Pages',
          ],
          githubLink: { label: 'Github代码链接', url: 'https://github.com/hockchiyeer/google-ai-studio-generated-agile-maturity-assessment-app' },
          appLink: { label: '应用链接', url: 'https://hockchiyeer.github.io/google-ai-studio-generated-agile-maturity-assessment-app' },
          approach: "**开发方式：**上传包含 Macro 程序的 Excel 文档，要求 DeepSeek 将其转换为应用程序，再经其他 AI 模型迭代开发、持续修正及加固。",
          conversationLink: {
            "label": "DeepSeek 开发指令及调整对话",
            "url": "https://chat.deepseek.com/share/8ckgtd2xyqczu1s9i5"
          },
          demoLink: {
            "label": "演示应用程序（经其他 AI 模型加固）",
            "url": "https://hockchiyeer.github.io/agile-project-maturity-assessment-app/"
          },
          sourceLink: {
            "label": "开源源代码（DeepSeek 起步版项目）",
            "url": "https://github.com/hockchiyeer/agile-project-maturity-assessment-app"
          },
        },
        secretariat: {
          "name": "华团秘书处行政管理系统",
          "subtitle": "HTML 与 JavaScript 单页应用程序（Single Page Application）",
          "description": "针对华团秘书处日常行政工作的客制化管理系统。",
          "approach": "**开发方式：**多个 AI 模型接力完成开发、需求评估、改进与技术债（Technical Debt）修复。",
          "features": [],
          "stages": [
            {
              "title": "ChatGPT：初步构思及应用程序开发",
              "description": "针对工作坊学员提出 AI 如何协助华团秘书处日常工作的问题，我先要求 ChatGPT 润饰草拟好的回复内容，介绍如何运用 Vibe Coding 生成客制化软件工具，再要求它直接生成这套系统。",
              "links": [
                {
                  "label": "ChatGPT 对话",
                  "url": "https://chatgpt.com/share/6b2499a4-83f4-83ec-99c4-8e80a7c60252"
                }
              ]
            },
            {
              "title": "Meta AI：需求差距评估及改进",
              "description": "评估 ChatGPT 生成的应用程序与实际需求之间的差距，并针对发现的问题进行改进与修复。",
              "links": [
                {
                  "label": "Meta AI 对话",
                  "url": "https://www.meta.ai/share/c/no0lprvQut"
                }
              ]
            },
            {
              "title": "Claude AI：进一步评估、修复及加固",
              "description": "评估由 ChatGPT 生成、再经 Meta AI 改进的应用程序与实际需求之间的差距，进一步改进、修复及加固。以下是技术债修复的相关对话记录。",
              "links": [
                {
                  "label": "Claude 对话 ①",
                  "url": "https://claude.ai/share/2e6160e3-ed95-4b7a-9d93-e93ee476b4a0"
                },
                {
                  "label": "Claude 对话 ②",
                  "url": "https://claude.ai/share/5aff4b54-c47f-4c54-a570-1ab74987af47"
                },
                {
                  "label": "Claude 对话 ③",
                  "url": "https://claude.ai/share/7f9d3319-e44d-49d5-bfba-0211dabbb048"
                },
                {
                  "label": "Claude 对话 ④",
                  "url": "https://claude.ai/share/55a454f6-5a40-4cef-8634-72a01bc97d6f"
                }
              ]
            }
          ],
          "note": {
            "title": "💡 请特别注意：跨模型协作与开发接续",
            "paragraphs": [
              "我使用了四个不同的 Email 账号，以获取更多免费的 Token 使用额度。",
              "我只需要将之前负责开发、但尚未完成任务的 AI 模型的完整对话记录，以及 CLI Command Execution Logs，复制并粘贴给下一个 AI 模型。",
              "这样，一个对之前开发过程毫无所知的 AI 模型，也能够掌握此前的讨论脉络、开发进度及程序生成结果，从而无缝衔接并继续完成尚未解决的任务。"
            ]
          },
          "sourceLink": {
            "label": "最终开源源代码",
            "url": "https://github.com/hockchiyeer/malaysian-chinese-association-secretariat-management-system"
          }
        },
        swotTows: {
          "name": "SWOT-TOWS 分析：策略综合引擎",
          "subtitle": "策略分析与综合应用程序",
          "description": "协助组织进行策略分析与综合的应用程序。",
          "approach": "**开发方式：**先通过 Google Gemini Canvas 生成初版，再通过 Google AI Studio 进一步加固。",
          "features": [
            "**SWOT 分析**识别组织的优势、劣势、机会与威胁",
            "**TOWS** 以 SWOT 为基础制定策略，将优势与劣势同外部机会及威胁相结合",
            "例如：运用自身优势把握外部机会"
          ],
          "canvasLink": {
            "label": "Google Gemini Canvas 初版",
            "url": "https://share.gemini.google/IKCaaxApA5xR"
          },
          "aiStudioLink": {
            "label": "Google AI Studio 加固版",
            "url": "https://ai.studio/apps/2567c7ce-3835-409b-a37a-508372727390"
          },
          "sourceLink": {
            "label": "最终开源源代码",
            "url": "https://github.com/hockchiyeer/swot-tows-analysis-app"
          }
        },
      },
      toolRankings: {
        title: '编码任务 AI 工具排名',
        subtitle: '效率、准确性和输出质量（个人经验）',
        tools: [
          { rank: 1, name: 'OpenAI Codex - GPT-5.5 Ultra High Thinking', score: '9.0/10', url: 'https://openai.com/codex/' },
          { rank: 2, name: 'Google Antigravity - Claude Sonnet 4.6 High Thinking', score: '7.8/10', url: 'https://antigravity.google/' },
          { rank: 3, name: 'Cursor Agents', score: '6.8/10', url: 'https://cursor.com/agents' },
          { rank: 4, name: 'GitHub Copilot Free - GPT-4.1 mini model', score: '5.8/10', url: 'https://github.com/features/copilot' },
          { rank: 5, name: 'Google Antigravity - Gemini Pro 3.1 High Thinking', score: '5.6/10', url: 'https://antigravity.google/' },
        ],
      },
      closing: {
        "title": "最后总结",
        "paragraphs": [
          "这些案例说明：AI 不只是用来生成文字、图像或回答问题，也可以成为协助个人、部门及企业建立自身软件开发能力的工具。",
          "我更重视的，不是 AI 能够替我们完成多少工作，而是我们能否善用 AI，将一次性的 AI 辅助，转化为自己可以长期拥有、重复使用，并以最低成本持续运作的能力。"
        ],
        "motto": "🚀 不只是借用 AI 的能力，而是运用 AI 建立自己的能力。"
      },
    },

    // Strategic Insights Section
    strategicInsights: {
      title: '关键战略问题',
      subtitle: '通过 AI 容量重新分配重新框架竞争优势',
      question:
        '如果你的团队完全停止花时间在反应性任务上——回应竞争对手公告、生成例行报告、管理低价值沟通——并将释放的容量重新投入到 AI 增强的战略工作中，你会追求什么投资机会？',
      insight:
        '这个问题通常比"我们如何应对竞争对手的最新产品发布？"更接近真正的竞争优势来源。',
      keyPoint:
        '真正的竞争优势不在于做得更多，而在于将人力容量从反应性工作重新分配到战略思维——由 AI 增强。',
    },

    // Subtract Principle Section
    subtractPrinciple: {
      title: '减法原理',
      subtitle: '当 AI 偏离轨道时，重置——不要放大',
      description:
        '当 AI 轨迹变得低效或不对齐时，解决方案不是应用更多计算或更用力推动。相反，应该重置到干净状态、切换模型或注入新的视角。',
      corePrinciplesLabel: '核心原则：',
      principles: [
        '在有缺陷的轨迹上应用更多计算是在错误方向上的蛮力',
        'AI 输出质量下降时重置到干净状态',
        '切换模型以获得新的视角和方法',
        '注入人类判断力以重定向轨迹',
        '认识到何时放大会使事情变得更糟而不是更好',
      ],
    },

    // Key Takeaways Section
    keyTakeaways: {
      title: '核心要点',
      subtitle: 'AI 部署成功的核心原则',
      takeaways: [
        {
          icon: '⚡',
          title: 'AI 是放大器——方向最重要',
          description:
            'AI 不决定结果——你的战略才决定。正确的战略会被放大以产生超额回报。有缺陷的战略会被放大以加速失败。首先修复方向。',
        },
        {
          icon: '✖',
          title: '倍增器双向工作',
          description:
            '每个 AI 部署都是一个力量倍增器。大规模生产有缺陷的信息不是力量——而是大规模的弱点。战略清晰度乘以 AI 是唯一的持久优势之路。',
        },
        {
          icon: '📈',
          title: '复利器奖励早期采用者',
          description:
            'AI 优势通过数据、工作流和速度护城河复利累积。今天构建 AI 系统的团队创造的领先优势是后来者无法弥补的——无论预算多少。',
        },
        {
          icon: '◆',
          title: '拥有战略——使用 AI 加速',
          description:
            '用 AI 生成框架、检索知识、分析数据并扩展执行。但始终拥有战略逻辑、核心假设和质量标准。',
        },
        {
          icon: '−',
          title: '减法原理：重置，不要放大',
          description:
            '当 AI 偏离轨道时——重置到干净状态、切换模型、注入新视角。在有缺陷的轨迹上应用更多计算是在错误方向上的蛮力。',
        },
      ],
    },

    // Your AI Journey Section
    aiJourney: {
      title: '你的 AI 之旅',
      subtitle: '从这里开始',
      tagline: '不是用 AI 说得更多，而是用 AI 更清楚地看到你实际在做什么',
      steps: [
        { step: 1, title: '放大', description: '正确的战略' },
        { step: 2, title: '倍增', description: '有效的执行' },
        { step: 3, title: '复利', description: '竞争优势' },
      ],
      cta: '立即开始你的转变',
      author: 'Er Hock Chiye | AI 用例实践者',
    },


    // Cross-Model Validation Section
    crossModelValidation: {
      title: '多模型交叉验证工作流',
      subtitle: '使用 [Google NotebookLM](https://notebooklm.google.com/) 减少幻觉并扩展上下文',
      description: '不要止步于单一AI模型的总结与结论——用同一提示词在多个模型间交叉验证，才能拓宽内容的广度与深度。',
      steps: [
        { title: '建立基准', description: '在NotebookLM新建笔记本，导入PDF、研究报告等资料作为基准数据源。' },
        { title: '多模型并行测试', description: '使用同一Prompt，同时发给多个大语言模型（如 [ChatGPT](https://chatgpt.com/)、[Gemini](https://gemini.google.com/)、[Claude](https://claude.ai/)、[DeepSeek](https://deepseek.com/)、[Qwen](https://chat.qwen.ai/)）。' },
        { title: '汇总与对齐', description: '将模型答复导入NotebookLM，一键摘要梳理各模型脉络，提炼共识与分歧。' },
        { title: '最终判断', description: '多模型加上多来源文档辅以人工验证，提炼出更客观、全面的深度洞察。' }
      ]
    },

    // AI Red Teaming Section
    aiRedTeaming: {
      title: 'AI 红队分析',
      subtitle: '让AI扮演你竞争对手的CEO',
      description: '在竞争对手之前，强迫AI找出你最容易被利用的弱点。',
      questions: [
        '如果我们的头号竞争对手下季度发起一场攻势性的campaign，他们最具破坏力的角度会是什么？',
        '资金充足的对手现在就能利用的三个最该被防守的弱点是什么？',
        '当下哪个市场细分群体最容易被竞争对手的报价拿下？',
        '我们正在做的哪些战略假设最有可能是错的？'
      ]
    },

    // Production Observations Section
    productionObservations: {
      title: '来自AI生产环境使用的4个关键观察',
      subtitle: '在长期、多模型AI辅助运营中得来的宝贵经验',
      observations: [
        { title: '需求会随时间漂移', description: '上下文会在长对话中碎片化，模型逐渐偏离最初目标。务必时常回到第一原则。' },
        { title: '天生并非为质量而优化', description: '模型会自信地产出有缺陷的结果。务必在每一个高风险决策节点建立人工验证。' },
        { title: '有广度没有深度', description: 'AI的输出覆盖面广，却常遗漏具体边界场景。深度需要独立验证。' },
        { title: '完全放手的陷阱', description: '把战略外包给AI或许很快，但无法保证正确性。没有正确性的速度是一种负担。' }
      ]
    },

    // AI Moats Section
    aiMoats: {
      title: '复利效应：构建长期的AI护城河',
      subtitle: 'AI带来的优势并非一成不变，它会复利累积',
      description: '先行者建立的领先优势，后来者即便投入再多预算也难以追平。',
      timeline: [
        { period: '第 1-3 个月', title: 'AI 采用', description: '部署AI工具，建立提示词库，搭建初始工作流。小而可见的收益显现。' },
        { period: '第 4-6 个月', title: 'AI 融合', description: 'AI被嵌入核心流程，组织知识被沉淀下来，团队能力开始复利累积。' },
        { period: '第 7-12 个月', title: 'AI 系统化', description: '各AI系统相互反哺。客户数据反哺产品，销售数据反哺内容战略。' },
        { period: '第 2 年以上', title: 'AI 复利', description: '指数级的数据护城河，自我强化的反馈循环。对手难以用合理成本追平。' }
      ]
    },

    // PPTX Showcase
    pptShowcase: {
      title: 'AI 主题幻灯片集',
      subtitle: '双语预览与下载',
      description: '三份示例幻灯片，演示同一 AI 应用框架如何在测试、政治与企业战略间迁移与变通。',
      conclusionText: '在算力、模型与知识资源日益充裕(Abundance of Resources)的时代,掌握一种AI应用框架,往往能够快速迁移到多个行业与领域。',
      caseLabel: '应用案例',
      caseExample: '测试自动化 → 政治博弈 → 商业战略',
      items: [
        {
          id: 'amplifier',
          filename: 'AI_As_Amplifier_Multiplier_Compounder_Chinese_version_35_slides.pptx',
          title: 'AI 作为放大器（中文）',
          caption: '在算力、模型与知识资源日益充裕的时代，掌握一种 AI 应用框架可以快速迁移到多个行业与领域。',
        },
        {
          id: 'testing',
          filename: 'AI_in_Software_Test_Automation_ByErHockChiye.pptx',
          title: '软件测试自动化中的 AI',
          caption: 'AI 在软件测试自动化中的实战应用与框架迁移示例。',
        },
        {
          id: 'politics',
          filename: 'AI政治策略课程_完整版.pptx',
          title: 'AI 政治策略课程',
          caption: '选举与政治组织动员的 AI 应用案例与策略框架。',
        },
      ],
      preview: '预览',
      download: '下载',
    },

    // Footer
    footer: {
      aboutTitle: '关于本站',
      aboutText:
        '这个教育资源探讨了 AI 如何放大组织能力——无论好坏。本站呈现的战略原则来自真实案例研究和 AI 部署最佳实践。',
      keyTakeaway: '核心要点',
      keyTakeawayText:
        'AI 不会让你变得更聪明。它只会放大你已经在做的事。问题不是是否使用 AI——而是你的战略是否足够强大，能够被放大。',
    },
  },
};

export type BaseContent = typeof base.en;

export const i18n = {
  en: { ...base.en, ui: ui.en },
  zh: { ...base.zh, ui: ui.zh },
  ms: { ...ms, ui: ui.ms },
};

export type Content = typeof i18n.en;

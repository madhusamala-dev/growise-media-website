import { useEffect } from 'react'
import { ArrowRight, Building2, HelpCircle, Mail, MessageCircle, Shield } from 'lucide-react'
import { Container } from '../ui/Container'
import { Button } from '../ui/Button'

const PAGE_TITLE = 'Contact GroWise | TrainingMug Private Limited'
const PAGE_DESCRIPTION =
  'Contact GroWise Media (owned and operated by TRAININGMUG PRIVATE LIMITED) for general support, privacy and data requests, data deletion instructions, and social media integration assistance.'

const contactMethods = [
  {
    icon: HelpCircle,
    title: 'General Support',
    description:
      'For questions about GroWise, account access, onboarding, subscriptions, platform features, and technical assistance.',
    action: {
      label: 'support@growise.media',
      href: 'mailto:support@growise.media?subject=General%20Support%20Inquiry',
    },
  },
  {
    icon: Shield,
    title: 'Privacy & Data Requests',
    description:
      'For requests relating to personal information, data access, correction, privacy concerns, or questions about how GroWise processes your data.',
    action: {
      label: 'support@growise.media',
      href: 'mailto:support@growise.media?subject=Privacy%20%26%20Data%20Request',
    },
  },
  {
    icon: Mail,
    title: 'Data Deletion Requests',
    description:
      'Users can request deletion of their GroWise account and associated personal data.',
    action: {
      label: 'support@growise.media',
      href: 'mailto:support@growise.media?subject=Data%20Deletion%20Request',
    },
    secondaryAction: {
      label: 'View Data Deletion Instructions',
      href: '/data-deletion',
    },
  },
  {
    icon: MessageCircle,
    title: 'Social Media Integration Support',
    description:
      'For help connecting, managing, or disconnecting social media accounts integrated with GroWise, including Instagram, Facebook Pages, WhatsApp Business, YouTube, and LinkedIn (where supported).',
    action: {
      label: 'support@growise.media',
      href: 'mailto:support@growise.media?subject=Social%20Media%20Integration%20Support',
    },
  },
]

export function ContactPage() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = PAGE_TITLE

    let metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const previousDesc = metaDesc?.getAttribute('content') ?? null
    if (!metaDesc) {
      metaDesc = document.createElement('meta')
      metaDesc.setAttribute('name', 'description')
      document.head.appendChild(metaDesc)
    }
    metaDesc.setAttribute('content', PAGE_DESCRIPTION)

    return () => {
      document.title = previousTitle
      if (metaDesc && previousDesc !== null) {
        metaDesc.setAttribute('content', previousDesc)
      }
    }
  }, [])

  return (
    <section className="relative bg-ink-950 py-24 lg:py-32">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-30" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-3xl font-bold text-paper-50 sm:text-4xl lg:text-5xl">
            Contact GroWise
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-300">
            Have a question, need help, or want to exercise your data rights? We&apos;re here to help.
            Reach out to our team and we&apos;ll get back to you as soon as possible.
          </p>

          {/* Contact Categories */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {contactMethods.map((method) => {
              const Icon = method.icon
              return (
                <div
                  key={method.title}
                  className="flex flex-col rounded-3xl border border-white/10 bg-ink-900 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ember-500/50"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ember-500/10">
                    <Icon className="h-6 w-6 text-ember-400" aria-hidden />
                  </span>
                  <h2 className="mt-5 font-display text-lg font-bold text-white">
                    {method.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-400">
                    {method.description}
                  </p>
                  <div className="mt-5 flex flex-col items-start gap-3">
                    <Button
                      href={method.action.href}
                      variant="outlineLight"
                      size="sm"
                    >
                      {method.action.label}
                    </Button>
                    {method.secondaryAction && (
                      <a
                        href={method.secondaryAction.href}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-ember-400 underline underline-offset-4 transition-colors hover:text-ember-300"
                      >
                        {method.secondaryAction.label}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                      </a>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Response Time */}
          <div className="mt-10 rounded-3xl border border-white/10 bg-ink-900 p-8 text-center">
            <h2 className="font-display text-xl font-bold text-paper-50">
              Response Time
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-300">
              We aim to respond to all inquiries within 2 business days.
              <br className="hidden sm:inline" /> For urgent data deletion requests, please include{' '}
              <strong className="text-paper-100">&quot;Urgent — Data Deletion Request&quot;</strong> in your email
              subject line.
            </p>
          </div>

          {/* Company Information */}
          <div className="mt-8 rounded-3xl border border-white/10 bg-ink-900 p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ember-500/10">
                <Building2 className="h-6 w-6 text-ember-400" aria-hidden />
              </span>
              <div className="space-y-3 text-[15px] leading-relaxed text-ink-300">
                <h2 className="font-display text-xl font-bold text-paper-50">
                  Company Information
                </h2>
                <p className="text-sm text-ink-300">
                  GroWise Media is a product owned and operated by{' '}
                  <strong className="text-paper-100">TrainingMug Private Limited</strong>.
                </p>
                <div className="space-y-2 pt-1 text-sm">
                  <p>
                    <strong className="text-paper-100">Legal Entity:</strong> TRAININGMUG PRIVATE LIMITED
                  </p>
                  <div>
                    <p className="font-semibold text-paper-100">Registered Office:</p>
                    <address className="mt-1 not-italic text-ink-300">
                      FLAT NO-302, PLOT NO-09 ESHWAR RESIDENCY,
                      <br />
                      5TH PHASE KPHB COLONY, MALKAJGIRI,
                      <br />
                      HYDERABAD, TELANGANA, INDIA – 500072.
                    </address>
                  </div>
                  <p>
                    <strong className="text-paper-100">Email:</strong>{' '}
                    <a
                      href="mailto:support@growise.media"
                      className="text-ember-400 underline underline-offset-4 hover:text-ember-300"
                    >
                      support@growise.media
                    </a>
                  </p>
                  <p>
                    <strong className="text-paper-100">Website:</strong>{' '}
                    <a
                      href="https://www.growise.media"
                      className="text-ember-400 underline underline-offset-4 hover:text-ember-300"
                    >
                      https://www.growise.media
                    </a>
                  </p>
                  <p>
                    <strong className="text-paper-100">Application:</strong>{' '}
                    <a
                      href="https://app.growise.media"
                      className="text-ember-400 underline underline-offset-4 hover:text-ember-300"
                    >
                      https://app.growise.media
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Legal Navigation */}
          <nav
            aria-label="Legal navigation"
            className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-6 text-sm text-ink-400"
          >
            <a href="/" className="text-ink-300 transition-colors hover:text-ember-400">
              Home
            </a>
            <a href="/privacy-policy" className="text-ink-300 transition-colors hover:text-ember-400">
              Privacy Policy
            </a>
            <a href="/terms" className="text-ink-300 transition-colors hover:text-ember-400">
              Terms of Service
            </a>
            <a href="/cookie-policy" className="text-ink-300 transition-colors hover:text-ember-400">
              Cookie Policy
            </a>
            <a href="/data-deletion" className="text-ink-300 transition-colors hover:text-ember-400">
              Data Deletion
            </a>
            <a href="/contact" className="text-ember-400 transition-colors hover:text-ember-300">
              Contact
            </a>
          </nav>
        </div>
      </Container>
    </section>
  )
}

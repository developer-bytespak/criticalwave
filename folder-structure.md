criticalwave/
│
├── app/
│   ├── layout.tsx
│   ├── globals.css
│   ├── page.tsx                              // Homepage (/)
│
│   ├── about/
│   │   └── page.tsx                          // /about
│
│   ├── experience/
│   │   └── page.tsx                          // /experience
│
│   ├── certifications/
│   │   └── page.tsx                          // /certifications
│
│   ├── terms-conditions/
│   │   └── page.tsx                          // /terms-conditions
│
│   ├── privacy-policy/
│   │   └── page.tsx                          // /privacy-policy
│
│   ├── accessibility-statement/
│   │   └── page.tsx                          // /accessibility-statement
│
│   ├── federal-page/
│   │   └── page.tsx                          // /federal-page
│
│   ├── (services)/                           // Route group (no /services in URL)
│   │   ├── energy-consulting/
│   │   │   └── page.tsx                      // /energy-consulting
│   │   ├── project-management/
│   │   │   └── page.tsx                      // /project-management
│   │   ├── critical-infrastructure-support/
│   │   │   └── page.tsx                      // /critical-infrastructure-support
│   │   ├── customized-solutions/
│   │   │   └── page.tsx                      // /customized-solutions
│   │   ├── compliance-it-solutions/
│   │   │   └── page.tsx                      // /compliance-it-solutions
│   │   └── technical-writing-services/
│   │       └── page.tsx                      // /technical-writing-services
│
│   ├── (power-solutions)/                    // Route group (no /power-solutions in URL)
│   │   ├── design/
│   │   │   └── page.tsx                      // /design
│   │   ├── support/
│   │   │   └── page.tsx                      // /support
│   │   ├── troubleshooting/
│   │   │   └── page.tsx                      // /troubleshooting
│   │   ├── installation/
│   │   │   └── page.tsx                      // /installation
│   │   ├── compliance/
│   │   │   └── page.tsx                      // /compliance
│   │   └── commissioning/
│   │       └── page.tsx                      // /commissioning
│
│   ├── intellimaint-ai-assistant/
│   │   └── page.tsx                          // /intellimaint-ai-assistant
│
│   ├── free-consultation/
│   │   └── page.tsx                          // ✅ corrected spelling (/free-consultation)
│
│   ├── contact/
│   │   └── page.tsx                          // /contact
│
│   └── not-found.tsx                         // Custom 404
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── PageWrapper.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Section.tsx
│   ├── forms/
│   │   ├── ContactForm.tsx
│   │   └── ConsultationForm.tsx
│   ├── seo/
│   │   └── MetaTags.tsx
│
├── lib/
│   ├── utils.ts
│   ├── data.ts
│   └── api.ts
│
├── public/
│   ├── favicon.ico
│   ├── logo.svg
│   ├── images/
│   │   ├── hero/
│   │   ├── services/
│   │   ├── power-solutions/
│   │   ├── team/
│   │   └── projects/
│
├── styles/
│   ├── globals.css
│   ├── variables.css
│   └── animations.css
│
├── types/
│   ├── index.d.ts
│   └── content.ts
│
├── .env.local
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json

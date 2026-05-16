import Link from "next/link";

export default function DeployPage() {
  return (
    <>
      {/* Header */}
      <div className="mb-12">
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.15)] text-[#163300] dark:text-[#9fe870] text-sm font-semibold">
          Deployment
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[0.9] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
          Deploy the <span className="text-[#9fe870]">Web App</span>
        </h1>
        <p className="text-lg text-[#454745] dark:text-[#868685] max-w-2xl leading-relaxed">
          Host the OLX Car Finder web interface publicly for your team or customers. Multiple deployment options available.
        </p>
      </div>

      {/* Deploy to Vercel */}
      <section className="mb-12">
        <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] p-6 sm:p-8 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
          <div className="flex items-center gap-3 mb-2">
            <span className="inline-block px-3 py-1 rounded-full bg-[#9fe870] text-[#163300] text-xs font-bold uppercase tracking-wider">
              Recommended
            </span>
            <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6]">Deploy to Vercel</h2>
          </div>
          <p className="text-sm text-[#454745] dark:text-[#868685] mb-6">
            One-click deployment. Vercel is the creator of Next.js and the optimal hosting platform.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#9fe870] text-[#163300] flex items-center justify-center text-xs font-bold">1</span>
              <div>
                <p className="text-sm font-semibold text-[#0e0f0c] dark:text-[#e8ebe6]">Fork the repository</p>
                <p className="text-xs text-[#454745] dark:text-[#868685]">Fork <code className="bg-[#e8ebe6] dark:bg-[#2a2b28] px-1 py-0.5 rounded">olx-cli</code> to your GitHub account.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#9fe870] text-[#163300] flex items-center justify-center text-xs font-bold">2</span>
              <div>
                <p className="text-sm font-semibold text-[#0e0f0c] dark:text-[#e8ebe6]">Import to Vercel</p>
                <p className="text-xs text-[#454745] dark:text-[#868685]">Go to <a href="https://vercel.com/new" className="text-[#9fe870] hover:underline" target="_blank" rel="noopener noreferrer">vercel.com/new</a> and import your fork.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#9fe870] text-[#163300] flex items-center justify-center text-xs font-bold">3</span>
              <div>
                <p className="text-sm font-semibold text-[#0e0f0c] dark:text-[#e8ebe6]">Set environment variables</p>
                <p className="text-xs text-[#454745] dark:text-[#868685]">Add any API keys (see below). Deploy.</p>
              </div>
            </div>
          </div>

          <a
            href="https://vercel.com/new"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center mt-6 bg-[#0e0f0c] dark:bg-[#2a2b28] text-[#e8ebe6] font-semibold text-sm px-6 py-3 rounded-full hover:scale-105 active:scale-95 transition-transform"
          >
            ▲ Deploy to Vercel
          </a>
        </div>
      </section>

      {/* Deploy to Railway */}
      <section className="mb-12">
        <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] p-6 sm:p-8 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
          <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-2">Deploy to Railway</h2>
          <p className="text-sm text-[#454745] dark:text-[#868685] mb-4">
            Railway offers simple deployment with built-in CI/CD and generous free tier.
          </p>
          <pre className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto">
            <code className="text-sm text-[#9fe870] font-mono">
{`# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up`}
            </code>
          </pre>
        </div>
      </section>

      {/* Deploy to AWS/GCP */}
      <section className="mb-12">
        <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] p-6 sm:p-8 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
          <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-2">Deploy to AWS / GCP</h2>
          <p className="text-sm text-[#454745] dark:text-[#868685] mb-4">
            Use the standalone Next.js build output for containerized deployment.
          </p>
          <pre className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto mb-4">
            <code className="text-sm text-[#9fe870] font-mono">
{`# Build standalone output
npm run build

# The .next/standalone directory contains
# everything needed for deployment`}
            </code>
          </pre>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-[#0e0f0c] rounded-[20px] p-4 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
              <p className="text-sm font-semibold text-[#0e0f0c] dark:text-[#e8ebe6] mb-1">AWS</p>
              <p className="text-xs text-[#454745] dark:text-[#868685]">Use AWS Amplify, ECS with Fargate, or Elastic Beanstalk. The standalone output works with all of them.</p>
            </div>
            <div className="bg-white dark:bg-[#0e0f0c] rounded-[20px] p-4 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
              <p className="text-sm font-semibold text-[#0e0f0c] dark:text-[#e8ebe6] mb-1">GCP</p>
              <p className="text-xs text-[#454745] dark:text-[#868685]">Deploy to Cloud Run or App Engine. The Dockerfile approach works best for GCP.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Self-host with Docker */}
      <section className="mb-12">
        <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] p-6 sm:p-8 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
          <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-2">Self-host with Docker</h2>
          <p className="text-sm text-[#454745] dark:text-[#868685] mb-4">
            Run anywhere Docker is available. Full control over your deployment.
          </p>
          <pre className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto">
            <code className="text-sm text-[#9fe870] font-mono">
{`# Build the image
docker build -t olx-car-finder .

# Run the container
docker run -p 3000:3000 \\
  -e OPENAI_API_KEY=your-key \\
  olx-car-finder`}
            </code>
          </pre>
        </div>
      </section>

      {/* Environment Variables */}
      <section className="mb-12">
        <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-6">Environment Variables</h2>
        <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
                <th className="text-left px-6 py-4 text-sm font-bold text-[#0e0f0c] dark:text-[#e8ebe6]">Variable</th>
                <th className="text-left px-6 py-4 text-sm font-bold text-[#0e0f0c] dark:text-[#e8ebe6]">Required</th>
                <th className="text-left px-6 py-4 text-sm font-bold text-[#0e0f0c] dark:text-[#e8ebe6]">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[rgba(14,15,12,0.04)] dark:border-[rgba(232,235,230,0.04)]">
                <td className="px-6 py-4">
                  <code className="text-sm font-semibold text-[#163300] dark:text-[#9fe870] bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.12)] px-2 py-1 rounded-lg">OPENAI_API_KEY</code>
                </td>
                <td className="px-6 py-4 text-sm text-[#454745] dark:text-[#868685]">For AI chat only</td>
                <td className="px-6 py-4 text-sm text-[#454745] dark:text-[#868685]">OpenAI API key for the chat feature. Not needed for search/scoring.</td>
              </tr>
              <tr className="border-b border-[rgba(14,15,12,0.04)] dark:border-[rgba(232,235,230,0.04)]">
                <td className="px-6 py-4">
                  <code className="text-sm font-semibold text-[#163300] dark:text-[#9fe870] bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.12)] px-2 py-1 rounded-lg">ANTHROPIC_API_KEY</code>
                </td>
                <td className="px-6 py-4 text-sm text-[#454745] dark:text-[#868685]">Optional</td>
                <td className="px-6 py-4 text-sm text-[#454745] dark:text-[#868685]">Anthropic API key. Alternative to OpenAI for chat.</td>
              </tr>
              <tr>
                <td className="px-6 py-4">
                  <code className="text-sm font-semibold text-[#163300] dark:text-[#9fe870] bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.12)] px-2 py-1 rounded-lg">OLX_API_KEY</code>
                </td>
                <td className="px-6 py-4 text-sm text-[#454745] dark:text-[#868685]">For Pro tier</td>
                <td className="px-6 py-4 text-sm text-[#454745] dark:text-[#868685]">API key for rate-limit-free access. Required for enterprise deployments.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Custom Domain */}
      <section className="mb-12">
        <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] p-6 sm:p-8 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
          <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-2">Custom Domain Setup</h2>
          <p className="text-sm text-[#454745] dark:text-[#868685] mb-4">
            Point your own domain to the deployed application.
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.12)] text-[#163300] dark:text-[#9fe870] flex items-center justify-center text-xs font-bold">1</span>
              <p className="text-sm text-[#454745] dark:text-[#868685]">Add your domain in your hosting provider&apos;s dashboard (Vercel, Railway, etc.)</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.12)] text-[#163300] dark:text-[#9fe870] flex items-center justify-center text-xs font-bold">2</span>
              <p className="text-sm text-[#454745] dark:text-[#868685]">Add a CNAME record pointing to your hosting provider</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.12)] text-[#163300] dark:text-[#9fe870] flex items-center justify-center text-xs font-bold">3</span>
              <p className="text-sm text-[#454745] dark:text-[#868685]">SSL is automatically provisioned by most providers</p>
            </div>
          </div>
        </div>
      </section>

      <div className="text-center">
        <Link
          href="/docs/ai-integration"
          className="inline-flex items-center bg-[#9fe870] text-[#163300] font-semibold text-lg px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-transform"
        >
          Set Up AI Integration
          <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>
    </>
  );
}

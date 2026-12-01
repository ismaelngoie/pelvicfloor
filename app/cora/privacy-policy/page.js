// app/cora/privacy-policy/page.js
// Cora — privacy notice for live 1.2.7 and upcoming 1.2.8, prepared for owner review.

export const metadata = {
  title: "Privacy Policy | Cora",
  description: "Privacy Policy for Cora: AI Calorie & Food Log iOS app.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/cora/privacy-policy" },
  // See the note in ../contact/page.js: a different product needs its own card.
  openGraph: {
    title: "Privacy Policy | Cora",
    description: "Privacy Policy for Cora: AI Calorie & Food Log iOS app.",
    url: "https://pelvi.health/cora/privacy-policy",
    type: "website",
    images: [],
  },
  twitter: { card: "summary", title: "Privacy Policy | Cora", images: [] },
};

export default function CoraPrivacyPolicy() {
  return (
    // See the note in ../contact/page.js: min-h-full because this renders
    // inside the layout's scroll container, and safe-area side padding because
    // landscape insets are not zero.
    <div className="relative min-h-full">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-white" />
      <div className="relative mx-auto max-w-3xl px-6 pl-[max(1.5rem,var(--sal))] pr-[max(1.5rem,var(--sar))] py-16 sm:py-24">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-lg text-gray-500">
            Cora: AI Calorie &amp; Food Log
          </p>
          <p className="mt-1 text-sm text-gray-400">
            Versions 1.2.7 and 1.2.8 review draft · Prepared November 30, 2026 · Pelvi Health, LLC
          </p>
        </div>

        {/* Body */}
        <div className="prose prose-gray prose-lg max-w-none [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-gray-900 [&_p]:text-gray-600 [&_p]:leading-relaxed [&_li]:text-gray-600 [&_ul]:pl-5 [&_ul]:list-disc">

          <p className="rounded-xl bg-amber-50 px-5 py-4 !text-amber-900 font-medium border border-amber-100">
            <strong>Review draft for versions 1.2.7 and 1.2.8:</strong> This notice covers the
            currently distributed version 1.2.7 and the upcoming version 1.2.8 of the native Cora app.
            Its effective date is pending owner approval. The broader AI inputs described below
            exist in both versions. Fresh AI permission and the removal of optional analytics and
            advertising SDKs apply only to version 1.2.8; they do not change older installations.
          </p>
          <p className="rounded-xl bg-emerald-50 px-5 py-4 !text-emerald-800 font-medium border border-emerald-100">
            <strong>Summary:</strong> Cora keeps tracking records on your device and can sync them
            through your private iCloud database. Optional AI features send selected photos, text,
            and, for the coach, relevant profile and tracking records to Google Gemini through
            Firebase AI Logic. Barcode lookups use Open Food Facts. Version 1.2.7 also initializes
            analytics and attribution services described in section 5. Version 1.2.8 removes those
            optional SDKs and adds app and device verification through Firebase App Check and Apple
            attestation services.
          </p>

          {/* 1 */}
          <h2>1. Data We Collect</h2>
          <p>
            Cora handles information you enter, select, or permit the app to read from Apple Health:
          </p>
          <ul>
            <li><strong>Profile Information:</strong> Name, age, gender, height, optional profile photo, and health conditions you choose to record. Used to personalize your experience.</li>
            <li><strong>Nutrition Data:</strong> Food entries (name, calories, protein, carbs, fat), meal photos, meal times, and portion sizes.</li>
            <li><strong>Hydration Data:</strong> Water intake amounts, container types, and timestamps.</li>
            <li><strong>Weight Data:</strong> Weight entries with dates and units (kg/lbs).</li>
            <li><strong>Medication Data:</strong> Medication names, dosages, frequencies, schedule times, and adherence logs.</li>
            <li><strong>Cycle Data:</strong> Period start/end dates, flow levels, symptoms, mood, and energy levels.</li>
            <li><strong>Chat Messages:</strong> Conversations with the Cora AI coach, including messages sent for cloud AI processing and the history saved with your app records.</li>
            <li><strong>Food Photos:</strong> Photos taken or selected for AI nutrition analysis.</li>
            <li><strong>Searches and Preferences:</strong> Food search text, recipe requests, nutrition targets, and dietary preferences used by AI features.</li>
            <li><strong>Apple Health Data:</strong> Weight, active energy, and sleep data, according to the permissions you grant.</li>
            <li><strong>Technical and Security Data:</strong> App and SDK versions, verification tokens, attestation material, and request metadata used by Firebase and Apple to operate and protect the service.</li>
          </ul>
          <p>
            Cora does not require an account, email address, phone number, contacts, or precise
            location to use its tracking features. Information you include in a photo, message,
            or support email may contain additional personal details, so choose what you share.
          </p>

          {/* 2 */}
          <h2>2. How Data Is Stored</h2>
          <p>
            Your tracking records are primarily stored locally using Apple&apos;s SwiftData framework.
            If you have iCloud enabled for Cora, your data syncs across your Apple devices via Apple&apos;s
            CloudKit private database using your personal iCloud account. This is governed by{" "}
            <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer" className="text-rose-600 underline underline-offset-2">
              Apple&apos;s Privacy Policy
            </a>.
          </p>
          <p>
            Using cloud AI also sends the information described below to Google&apos;s services.
            Local storage and iCloud sync are separate from that processing and from provider
            caches, security operations, and any configured service logs.
          </p>

          {/* 3 */}
          <h2>3. AI Features, Data Sharing &amp; Version-Specific Choices</h2>
          <p className="rounded-xl bg-amber-50 px-5 py-4 !text-amber-900 font-medium border border-amber-100">
            <strong>Your choice:</strong> Version 1.2.8 asks for permission before AI content is
            sent. The updated permission replaces earlier photo-only consent. Manual logging
            works without agreeing to AI sharing.
          </p>
          <p>
            <strong>Version 1.2.7 uses older controls:</strong> Its food scanner has a photo-analysis
            permission prompt, but that prompt does not describe all the profile and tracking
            information used by the coach. Other AI entry points do not use the updated permission
            gate. Food search can send text as you type. Declining the old scanner prompt is not a
            general switch that disables all AI features or the analytics described in section 5.
          </p>
          <p>
            Both reviewed versions contain the following six request paths using <strong>Google Gemini</strong> through
            <strong> Firebase AI Logic and the Agent Platform Gemini API</strong> (formerly Vertex AI).
            Both are configured to use the Gemini 3.1 Flash-Lite model:
          </p>
          <ul>
            <li><strong>Food photo analysis:</strong> Your selected photo and analysis instructions are sent to estimate foods, portions, calories, and nutrients.</li>
            <li><strong>Pantry recipes:</strong> Your selected ingredient photo and recipe instructions are sent to suggest a recipe.</li>
            <li><strong>AI coach:</strong> Your message, any photo you attach, and up to 16 recent chat messages are sent with your name, age, gender, latest weight and weight goal, nutrition and hydration goals, current food and water records, medication names, doses and frequencies, and related context such as your logging streak and time of day. This may include a weight imported from Apple Health.</li>
            <li><strong>Food search:</strong> The food search text and language instructions are sent to generate food and nutrition results.</li>
            <li><strong>Meal suggestions:</strong> Meal type, calorie and macronutrient targets, dietary preferences, and language instructions are sent to suggest a meal.</li>
            <li><strong>Recipe details:</strong> A meal&apos;s name, calorie estimate, and language instructions are sent to generate ingredients and preparation steps.</li>
          </ul>
          <p>
            Requests are sent over encrypted connections. In <strong>version 1.2.8</strong>, you can
            turn <strong>AI Data Sharing</strong> off in Cora&apos;s Settings. This stops future AI
            content requests until you agree again; it does not recall information already sent.
            This Settings control and the fresh permission gate are changes in 1.2.8, not controls
            available in 1.2.7. You can avoid AI content requests by using manual logging. General
            app and device security checks are described in section 5.
          </p>
          <p>
            <strong>Provider retention:</strong> Firebase AI Logic states that the proxy itself does
            not store input or output content; the chosen Gemini provider&apos;s rules still apply.
            Google states that Agent Platform customer data is not used to train or fine-tune models
            without the cloud customer&apos;s prior permission or instruction. That provider commitment
            is separate from your AI-sharing choice in Cora and does not mean data is never retained.
          </p>
          <p>
            Caching is enabled in the Google Cloud project configuration reviewed for this notice. The configured
            model supports implicit in-memory caching; Google documents retention of applicable
            cached data for up to 24 hours, subject to model and request limits. Under Google&apos;s
            standard abuse-monitoring rules for models covered by that policy, suspicious flagged
            prompts may also be logged and reviewed for up to 90 days. Applicable agreements and
            exemptions can change those requirements; this is not a statement that every request is
            logged for 90 days.
          </p>
          <p>
            If Firebase AI monitoring is enabled for the project, sampled prompts and responses can
            also be stored in Google Cloud Observability services under their configured retention
            rules. This notice does not promise zero provider storage or a single retention period
            for all AI data.
          </p>
          <p>
            Provider details:{" "}
            <a href="https://firebase.google.com/support/privacy/" target="_blank" rel="noopener noreferrer" className="text-rose-600 underline underline-offset-2">
              Firebase privacy and retention
            </a>,{" "}
            <a href="https://docs.cloud.google.com/gemini-enterprise-agent-platform/resources/zero-data-retention" target="_blank" rel="noopener noreferrer" className="text-rose-600 underline underline-offset-2">
              Google&apos;s training and retention commitments
            </a>,{" "}
            <a href="https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/abuse-monitoring" target="_blank" rel="noopener noreferrer" className="text-rose-600 underline underline-offset-2">
              abuse monitoring
            </a>, and{" "}
            <a href="https://firebase.google.com/terms/data-processing-terms" target="_blank" rel="noopener noreferrer" className="text-rose-600 underline underline-offset-2">
              Firebase data processing terms
            </a>.
          </p>

          {/* 4 */}
          <h2>4. Barcode &amp; Food Search</h2>
          <p>
            Barcode lookups send the barcode number to <strong>Open Food Facts</strong>, a free and
            open-source food database, rather than to Google AI. Food search text uses Gemini as
            described in section 3. These are different services. Providers also receive the
            network metadata needed to handle requests.
          </p>
          <p>
            Open Food Facts privacy policy:{" "}
            <a href="https://world.openfoodfacts.org/privacy" target="_blank" rel="noopener noreferrer" className="text-rose-600 underline underline-offset-2">
              world.openfoodfacts.org/privacy
            </a>
          </p>

          {/* 5 */}
          <h2>5. Analytics, Attribution &amp; Security by Version</h2>
          <p>
            <strong>Version 1.2.7 initializes optional analytics and attribution SDKs.</strong>
            {" "}The app&apos;s identification and event code is enabled by default. The updated
            AI-sharing control described in section 3 is a separate change in 1.2.8.
          </p>
          <ul>
            <li><strong>Google Analytics for Firebase and Microsoft Clarity:</strong> Cora creates a persistent assigned analytics ID and passes the same ID to both services. It also sets gender and an age-range property in Firebase Analytics, reports the onboarding-completion event, and supplies screen labels and event tags to Clarity. This ID can associate activity across sessions.</li>
            <li><strong>Meta/Facebook:</strong> The app initializes the SDK for app events and attribution, with automatic app-event logging enabled. Its Meta advertiser-ID collection flag is disabled; that flag does not control other SDKs or establish that all attribution processing is disabled.</li>
            <li><strong>TikTok Business:</strong> The app initializes the Business SDK for app-event and attribution functionality using its configured defaults. The information a provider processes can depend on device permissions, provider settings, and the features used.</li>
          </ul>
          <p>
            These providers may also process technical app, device, and network information and
            diagnostics under their terms. For example, the providers&apos; documentation describes
            IP-derived general location and device or installation identifiers. The app&apos;s
            initialization of a provider does not mean every supported data field is sent on every
            request. Microsoft Clarity&apos;s capture and masking settings can affect which displayed
            content is included; this notice does not promise that all recorded sessions are anonymous
            or that every displayed health-related field is excluded.
          </p>
          <p>
            Provider information:{" "}
            <a href="https://support.google.com/analytics/answer/10285841" target="_blank" rel="noopener noreferrer" className="text-rose-600 underline underline-offset-2">
              Google Analytics data disclosures
            </a>,{" "}
            <a href="https://learn.microsoft.com/en-us/clarity/mobile-sdk/clarity-sdk-masking" target="_blank" rel="noopener noreferrer" className="text-rose-600 underline underline-offset-2">
              Microsoft Clarity masking
            </a>,{" "}
            <a href="https://www.facebook.com/legal/technology_terms" target="_blank" rel="noopener noreferrer" className="text-rose-600 underline underline-offset-2">
              Meta Business Tools terms
            </a>, and{" "}
            <a href="https://ads.tiktok.com/i18n/official/policy/business-products-terms" target="_blank" rel="noopener noreferrer" className="text-rose-600 underline underline-offset-2">
              TikTok Business Products Data Terms
            </a>.
          </p>
          <p>
            <strong>In version 1.2.8,</strong> the Microsoft Clarity, TikTok Business, and Meta/Facebook
            SDKs have been removed, Firebase Analytics collection is deactivated, and Cora&apos;s
            optional analytics identification and event calls are disabled. These release-specific
            changes do not disable telemetry in older installations.
          </p>
          <p>
            Firebase AI remains in use in both versions. <strong>Version 1.2.8 adds Firebase App Check</strong>,
            {" "}which may request
            app and device verification material through Apple App Attest or DeviceCheck. Google
            and Apple process verification tokens, attestation material, and technical request
            metadata to protect access and prevent abuse. Firebase AI Logic and App Check may also
            process SDK and Swift versions, model names, app identifiers and versions, and platform,
            device-model and OS metadata for service operation, diagnostics, and SDK adoption metrics.
            These provider diagnostics remain separate from optional analytics. Firebase states that
            its technical user-agent data is not linked to a user or device identifier. That statement
            is specific to this technical metadata, rather than the assigned analytics ID and associated
            1.2.7 events described above. Provider terms govern processing and retention. See{" "}
            <a href="https://firebase.google.com/docs/ios/app-store-data-collection" target="_blank" rel="noopener noreferrer" className="text-rose-600 underline underline-offset-2">
              Firebase&apos;s SDK data disclosures
            </a>.
          </p>

          {/* 6 */}
          <h2>6. Apple HealthKit</h2>
          <p>
            With your permission, Cora may read <strong>weight, active energy, and sleep data</strong>
            {" "}from Apple Health and write weight entries back. You control the Health permissions
            available to Cora in Apple&apos;s settings. AI sharing is a separate choice. If an imported
            weight becomes your latest weight, it can be included in a coach request when you use
            AI with sharing enabled. The AI context described in section 3 therefore may include
            information originally obtained from Apple Health.
          </p>

          {/* 7 */}
          <h2>7. Advertising &amp; Version Changes</h2>
          <p>
            Cora does not display advertisements. Version 1.2.7 includes the app-event and attribution
            SDKs described above. Version 1.2.8 removes those optional advertising and social-media
            SDKs and does not send app events through them. Granting AI sharing permission in 1.2.8
            does not turn those SDKs or Firebase Analytics back on. Installing an update does not
            recall information previously sent by an older version.
          </p>

          {/* 8 */}
          <h2>8. Deleting Your Data</h2>
          <p>
            Use <strong>Settings &gt; Delete All Data</strong> to request deletion of records managed
            by Cora, and use the app&apos;s PDF export feature if you want a copy first. Your iCloud
            storage and Apple Health records have separate controls in Apple&apos;s settings.
            Uninstalling Cora does not necessarily delete those records.
          </p>
          <p>
            Deleting local records, uninstalling the app, or revoking AI permission does not recall
            data already sent to a provider or promise immediate deletion of provider caches,
            security logs, or previously processed requests. Those copies follow the applicable
            provider rules. Contact us if you need help with a privacy or deletion request.
          </p>

          {/* 9 */}
          <h2>9. Children&apos;s Privacy</h2>
          <p>
            Cora is not directed at children under 13. Contact us if you believe a child has provided
            personal information through the app so we can review the concern and available deletion steps.
          </p>

          {/* 10 */}
          <h2>10. Your Rights</h2>
          <p>You may:</p>
          <ul>
            <li>View your tracking records within the app</li>
            <li>Delete app-managed records through Settings &gt; Delete All Data, subject to the separate provider retention described above</li>
            <li>Export a PDF report of selected tracking records</li>
            <li>In version 1.2.8, turn off AI Data Sharing in Settings and continue manual logging; version 1.2.7 does not have this updated control</li>
            <li>Disable iCloud sync (iOS Settings &gt; iCloud)</li>
          </ul>

          {/* 11 */}
          <h2>11. Changes to This Policy</h2>
          <p>
            We will update this notice when the described practices change. This draft documents
            the reviewed 1.2.7 data paths and the changes proposed for 1.2.8. Version 1.2.8 presents
            an updated AI-sharing notice and asks for fresh permission before AI requests. The owner
            must approve this review draft and its effective date before it becomes the published policy.
          </p>

          {/* 12 */}
          <h2>12. Contact</h2>
          <p>
            Questions? Reach us at{" "}
            <a href="mailto:contact@pelvi.health" className="text-rose-600 underline underline-offset-2">
              contact@pelvi.health
            </a>
          </p>

          {/* Footer */}
          <div className="!mt-16 rounded-xl border border-gray-200 bg-gray-50 px-6 py-5 text-center">
            <p className="!text-sm !text-gray-500 !mb-0">
              Cora is a wellness tracking tool, not a medical device. AI nutrition estimates can be
              inaccurate; barcode nutrition values come from Open Food Facts. Consult your healthcare provider
              for medical advice and treatment decisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

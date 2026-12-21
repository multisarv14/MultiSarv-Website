import { useState } from "react";
import { Layers, ShieldCheck, Zap } from "lucide-react";
import { useSEO } from "../hooks/useSEO";
import { PAGE_META } from "../seo";
import { applyTheme, DEFAULT_THEME, sanitizeTheme } from "../lib/theme";
import {
  AnnouncementBar, Badge, Button, ButtonLink, Card, CardSkeleton, EmptyState, ErrorState, Grid, Hero,
  SectionHeader, SelectField, Section, Skeleton, TextArea, TextField, Reveal,
} from "../components/ui";
import { useToast } from "../components/ui/Toast";

const SWATCHES = [
  ["Accent", "bg-blue-600"], ["Accent dark", "bg-blue-800"], ["Accent tint", "bg-blue-100"],
  ["Navy (primary)", "bg-slate-950"], ["Navy 800", "bg-slate-800"], ["Soft grey", "bg-slate-100"],
];

export default function DesignPreviewPage() {
  useSEO(PAGE_META["/design-preview"]);
  const toast = useToast();
  const [accent, setAccent] = useState(DEFAULT_THEME.accent);
  const [showError, setShowError] = useState(false);

  // Preview only: nothing is saved. The real value comes from Firestore siteSettings/theme.
  const changeAccent = (value: string) => {
    setAccent(value);
    applyTheme(sanitizeTheme({ ...DEFAULT_THEME, accent: value }));
  };

  return (
    <>
      <AnnouncementBar message="Announcement bar: a short, dismissible notice." href="/contact" linkLabel="Learn more" storageKey="ms-announcement-preview" />
      <Hero
        eyebrow="Design system"
        title="One light theme, one accent colour"
        description="Every component on this page reads its colours from CSS variables set in siteSettings.theme."
        actions={<><ButtonLink to="/contact">Primary action</ButtonLink><ButtonLink to="/services" variant="secondary" dark>Secondary action</ButtonLink></>}
      />

      <Section>
        <SectionHeader eyebrow="Tokens" title="Colour, type and the accent control" description="Change the accent below to see the whole page, header and footer follow it (preview only, nothing is saved)." />
        <div className="flex flex-wrap items-end gap-4 mb-8">
          <label className="text-sm font-semibold" htmlFor="accent-picker">Accent colour</label>
          <input id="accent-picker" type="color" value={accent} onChange={(e) => changeAccent(e.target.value)} className="h-11 w-16 rounded border border-slate-400 bg-white p-1" />
          <Button variant="secondary" onClick={() => changeAccent(DEFAULT_THEME.accent)}>Reset to default</Button>
        </div>
        <Grid cols={3}>
          {SWATCHES.map(([name, cls]) => (
            <div key={name} className="rounded-xl border border-slate-200 overflow-hidden">
              <div className={`h-16 ${cls}`} aria-hidden="true" />
              <p className="px-4 py-3 text-sm font-medium">{name}</p>
            </div>
          ))}
        </Grid>
        <div className="mt-10 space-y-2">
          <p className="font-display font-bold" style={{ fontSize: "var(--fs-display)" }}>Display heading</p>
          <p className="font-display font-bold" style={{ fontSize: "var(--fs-h1)" }}>Heading 1</p>
          <p className="font-display font-semibold" style={{ fontSize: "var(--fs-h2)" }}>Heading 2</p>
          <p className="font-display font-semibold" style={{ fontSize: "var(--fs-h3)" }}>Heading 3</p>
          <p className="text-slate-600">Body text in Inter. Headlines use Space Grotesk. No other fonts are used.</p>
        </div>
      </Section>

      <Section tone="soft">
        <SectionHeader eyebrow="Cards and grid" title="Cards in a responsive grid" align="center" as="h2" />
        <Grid cols={3}>
          {[[Layers, "Card one"], [ShieldCheck, "Card two"], [Zap, "Card three"]].map(([Icon, title], i) => {
            const I = Icon as typeof Layers;
            return (
              <div key={i}>
                <Reveal>
                  <Card title={title as string} icon={<I className="h-6 w-6" />} footer={<Badge>Badge</Badge>}>
                    Generous whitespace, a thin border and one accent. Cards scale from one column on phones to three on desktop.
                  </Card>
                </Reveal>
              </div>
            );
          })}
        </Grid>
      </Section>

      <Section>
        <SectionHeader eyebrow="Buttons and badges" title="Actions" />
        <div className="flex flex-wrap gap-3 mb-6">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge>Accent</Badge><Badge tone="neutral">Neutral</Badge><Badge tone="dark">Dark</Badge>
        </div>
      </Section>

      <Section tone="soft">
        <SectionHeader eyebrow="Form fields" title="Inputs" />
        <form className="grid gap-5 max-w-xl" onSubmit={(e) => { e.preventDefault(); toast.show("Form submitted (preview only).", "success"); }}>
          <TextField label="Full name" name="name" autoComplete="name" placeholder="Your name" />
          <TextField label="Email" name="email" type="email" autoComplete="email" hint="We only use this to reply." />
          <SelectField label="Topic" name="topic" defaultValue="">
            <option value="" disabled>Select a topic</option>
            <option>General enquiry</option>
            <option>Project</option>
          </SelectField>
          <TextField label="Field with an error" name="bad" defaultValue="abc" error="Enter a valid value." />
          <TextArea label="Message" name="message" placeholder="How can we help?" />
          <div><Button type="submit">Send</Button></div>
        </form>
      </Section>

      <Section>
        <SectionHeader eyebrow="Feedback" title="Toast, skeleton, empty and error states" />
        <div className="flex flex-wrap gap-3 mb-10">
          <Button variant="secondary" onClick={() => toast.show("Saved successfully.", "success")}>Success toast</Button>
          <Button variant="secondary" onClick={() => toast.show("Could not save. Try again.", "error")}>Error toast</Button>
          <Button variant="secondary" onClick={() => toast.show("Heads up: this is information.", "info")}>Info toast</Button>
        </div>
        <Grid cols={3}><CardSkeleton /><CardSkeleton /><div className="space-y-3"><Skeleton className="h-6 w-1/2" /><Skeleton /><Skeleton className="w-5/6" /></div></Grid>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <EmptyState title="Nothing here yet" description="When there is content, it will appear in this space." action={<ButtonLink to="/contact" variant="secondary">Contact us</ButtonLink>} />
          {showError
            ? <EmptyState title="Retried" description="The error state was cleared." />
            : <ErrorState description="We could not load this section." onRetry={() => setShowError(true)} />}
        </div>
      </Section>
    </>
  );
}

import React from "react";
import { HOME_SECTION_LABELS, type IndustryItem, type NavItem, type ServiceItem } from "../../data/siteContent";
import { ArrowDown, ArrowUp } from "lucide-react";
import { AdminActions, Card, DocEditor, Field, Grid, IconSelect, LinesField, ListEditor, Toggle, slugify } from "./fields";

const IMG_HINT = "Paste an image link (https://…). Leave empty to use the default.";

// Display order follows the list order; save writes it back as 1, 2, 3…
const renumber = <T extends { order: number }>(items: T[]) => items.map((it, i) => ({ ...it, order: i + 1 }));

function uniqueId(base: string, taken: string[]) {
  let id = slugify(base);
  let n = 2;
  while (taken.includes(id)) id = `${slugify(base)}-${n++}`;
  return id;
}

/* ───────────── Website: logo, favicon, titles, navbar, footer, social ───────────── */
export function WebsiteEditor({ admin }: { admin: AdminActions }) {
  return (
    <DocEditor docKey="settings" title="Website settings" description="Logo, favicon, titles, header menu, footer and social links." admin={admin}>
      {(d, set) => (
        <div className="space-y-5">
          <Card title="Identity">
            <Grid>
              <Field label="Website name" value={d.siteName} onChange={(v) => set({ ...d, siteName: v })} />
              <Field label="Tagline" value={d.tagline} onChange={(v) => set({ ...d, tagline: v })} />
              <Field label="Logo image URL" type="url" value={d.logoUrl} onChange={(v) => set({ ...d, logoUrl: v })} hint={IMG_HINT} />
              <Field label="Favicon URL" type="url" value={d.faviconUrl} onChange={(v) => set({ ...d, faviconUrl: v })} hint="Square PNG or ICO link. Leave empty to keep the current favicon." />
            </Grid>
          </Card>
          <Card title="Search engines (home page)">
            <Field label="Meta title" value={d.metaTitle} onChange={(v) => set({ ...d, metaTitle: v })} hint="Shown in the browser tab and in search results." />
            <Field label="Meta description" type="textarea" value={d.metaDescription} onChange={(v) => set({ ...d, metaDescription: v })} />
          </Card>
          <Card title="Header menu">
            <Field label="Contact button text" value={d.contactButtonLabel} onChange={(v) => set({ ...d, contactButtonLabel: v })} />
            <ListEditor<NavItem>
              items={d.nav}
              onChange={(nav) => set({ ...d, nav })}
              addLabel="Add menu item"
              itemTitle={(n) => n.label}
              newItem={() => ({ label: "New link", path: "/", visible: true })}
              render={(n, up) => (
                <div className="space-y-3">
                  <Grid cols={3}>
                    <Field label="Label" value={n.label} onChange={(v) => up({ label: v })} />
                    <Field label="Link" value={n.path} onChange={(v) => up({ path: v })} hint="Example: /about or https://…" />
                    <div className="flex items-end pb-2"><Toggle label="Visible" checked={n.visible !== false} onChange={(v) => up({ visible: v })} /></div>
                  </Grid>
                  {n.autoServices ? (
                    <p className="text-xs text-slate-500">The dropdown lists your active services automatically.</p>
                  ) : (
                    <ListEditor
                      items={n.children ?? []}
                      onChange={(children) => up({ children })}
                      addLabel="Add dropdown link"
                      itemTitle={(c) => c.label}
                      newItem={() => ({ label: "New link", path: "/" })}
                      render={(c, upc) => (
                        <Grid>
                          <Field label="Label" value={c.label} onChange={(v) => upc({ label: v })} />
                          <Field label="Link" value={c.path} onChange={(v) => upc({ path: v })} />
                        </Grid>
                      )}
                    />
                  )}
                </div>
              )}
            />
          </Card>
          <Card title="Footer">
            <Field label="Description" type="textarea" value={d.footer.description} onChange={(v) => set({ ...d, footer: { ...d.footer, description: v } })} />
            <Grid>
              <Field label="Footer tagline" value={d.footer.tagline} onChange={(v) => set({ ...d, footer: { ...d.footer, tagline: v } })} />
              <Field label="Copyright text" value={d.footer.copyright} onChange={(v) => set({ ...d, footer: { ...d.footer, copyright: v } })} hint="The year is added automatically." />
              <Field label="Services column heading" value={d.footer.servicesHeading} onChange={(v) => set({ ...d, footer: { ...d.footer, servicesHeading: v } })} />
              <Field label="Industries column heading" value={d.footer.industriesHeading} onChange={(v) => set({ ...d, footer: { ...d.footer, industriesHeading: v } })} />
            </Grid>
            <h4 className="text-xs font-mono font-bold uppercase text-slate-500">Company links</h4>
            <ListEditor
              items={d.footer.companyLinks}
              onChange={(companyLinks) => set({ ...d, footer: { ...d.footer, companyLinks } })}
              addLabel="Add footer link"
              itemTitle={(l) => l.label}
              newItem={() => ({ label: "New link", path: "/" })}
              render={(l, up) => (
                <Grid>
                  <Field label="Label" value={l.label} onChange={(v) => up({ label: v })} />
                  <Field label="Link" value={l.path} onChange={(v) => up({ path: v })} />
                </Grid>
              )}
            />
          </Card>
          <Card title="Social media links">
            <ListEditor
              items={d.social}
              onChange={(social) => set({ ...d, social })}
              addLabel="Add social link"
              itemTitle={(l) => l.label}
              newItem={() => ({ label: "LinkedIn", url: "", visible: true })}
              render={(l, up) => (
                <Grid cols={3}>
                  <Field label="Name" value={l.label} onChange={(v) => up({ label: v })} />
                  <Field label="URL" type="url" value={l.url} onChange={(v) => up({ url: v })} placeholder="https://…" />
                  <div className="flex items-end pb-2"><Toggle label="Show in footer" checked={l.visible !== false} onChange={(v) => up({ visible: v })} /></div>
                </Grid>
              )}
            />
          </Card>
        </div>
      )}
    </DocEditor>
  );
}

/* ───────────── Homepage ───────────── */
export function HomeEditor({ admin }: { admin: AdminActions }) {
  return (
    <DocEditor docKey="home" title="Homepage" description="Hero, sections, order and visibility. Hidden sections disappear from the live home page." admin={admin}>
      {(d, set) => {
        const moveSection = (i: number, dir: -1 | 1) => {
          const j = i + dir;
          if (j < 0 || j >= d.sections.length) return;
          const sections = [...d.sections];
          [sections[i], sections[j]] = [sections[j], sections[i]];
          set({ ...d, sections });
        };
        return (
          <div className="space-y-5">
            <Card title="Section order and visibility">
              <ul className="space-y-2">
                {d.sections.map((s, i) => (
                  <li key={s.id} className="flex items-center justify-between gap-3 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2">
                    <span className="text-sm text-slate-800 dark:text-slate-200">{i + 1}. {HOME_SECTION_LABELS[s.id] ?? s.id}</span>
                    <div className="flex items-center gap-3">
                      <Toggle label={s.visible !== false ? "Visible" : "Hidden"} checked={s.visible !== false} onChange={(v) => set({ ...d, sections: d.sections.map((x, k) => (k === i ? { ...x, visible: v } : x)) })} />
                      <button type="button" aria-label="Move up" disabled={i === 0} onClick={() => moveSection(i, -1)} className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"><ArrowUp className="w-4 h-4" /></button>
                      <button type="button" aria-label="Move down" disabled={i === d.sections.length - 1} onClick={() => moveSection(i, 1)} className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"><ArrowDown className="w-4 h-4" /></button>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>

            <Card title="Hero banner">
              <Grid>
                <Field label="Badge text" value={d.hero.badge} onChange={(v) => set({ ...d, hero: { ...d.hero, badge: v } })} />
                <Field label="Hero image URL" type="url" value={d.hero.imageUrl} onChange={(v) => set({ ...d, hero: { ...d.hero, imageUrl: v } })} hint="Leave empty to keep the illustrated dashboard." />
                <Field label="Title (first part)" value={d.hero.titleLead} onChange={(v) => set({ ...d, hero: { ...d.hero, titleLead: v } })} />
                <Field label="Title (highlighted part)" value={d.hero.titleHighlight} onChange={(v) => set({ ...d, hero: { ...d.hero, titleHighlight: v } })} />
              </Grid>
              <Field label="Description" type="textarea" value={d.hero.description} onChange={(v) => set({ ...d, hero: { ...d.hero, description: v } })} />
              <Grid>
                <Field label="Main button text" value={d.hero.primaryCta.label} onChange={(v) => set({ ...d, hero: { ...d.hero, primaryCta: { ...d.hero.primaryCta, label: v } } })} hint="Empty hides the button." />
                <Field label="Main button link" value={d.hero.primaryCta.to} onChange={(v) => set({ ...d, hero: { ...d.hero, primaryCta: { ...d.hero.primaryCta, to: v } } })} />
                <Field label="Second button text" value={d.hero.secondaryCta.label} onChange={(v) => set({ ...d, hero: { ...d.hero, secondaryCta: { ...d.hero.secondaryCta, label: v } } })} />
                <Field label="Second button link" value={d.hero.secondaryCta.to} onChange={(v) => set({ ...d, hero: { ...d.hero, secondaryCta: { ...d.hero.secondaryCta, to: v } } })} />
              </Grid>
            </Card>

            <Card title="Stats strip">
              <ListEditor
                items={d.stats}
                onChange={(stats) => set({ ...d, stats })}
                addLabel="Add stat"
                itemTitle={(s) => s.val}
                newItem={() => ({ val: "", label: "" })}
                render={(s, up) => (
                  <Grid>
                    <Field label="Value" value={s.val} onChange={(v) => up({ val: v })} />
                    <Field label="Label" value={s.label} onChange={(v) => up({ label: v })} />
                  </Grid>
                )}
              />
            </Card>

            <Card title="Capabilities (services cards)">
              <Grid cols={3}>
                <Field label="Small heading" value={d.capabilities.kicker} onChange={(v) => set({ ...d, capabilities: { ...d.capabilities, kicker: v } })} />
                <Field label="Title" value={d.capabilities.title} onChange={(v) => set({ ...d, capabilities: { ...d.capabilities, title: v } })} />
                <Field label="Intro" value={d.capabilities.intro} onChange={(v) => set({ ...d, capabilities: { ...d.capabilities, intro: v } })} />
              </Grid>
              <ListEditor
                items={d.capabilities.items}
                onChange={(items) => set({ ...d, capabilities: { ...d.capabilities, items } })}
                addLabel="Add capability"
                itemTitle={(c) => c.title}
                newItem={() => ({ title: "New capability", desc: "", icon: "Code", to: "/services" })}
                render={(c, up) => (
                  <div className="space-y-3">
                    <Grid cols={3}>
                      <Field label="Title" value={c.title} onChange={(v) => up({ title: v })} />
                      <IconSelect value={c.icon} onChange={(v) => up({ icon: v })} />
                      <Field label="Link" value={c.to} onChange={(v) => up({ to: v })} />
                    </Grid>
                    <Field label="Description" type="textarea" value={c.desc} onChange={(v) => up({ desc: v })} />
                  </div>
                )}
              />
            </Card>

            <Card title="Industries section heading">
              <p className="text-xs text-slate-500">The industry cards themselves are managed under “Industries”.</p>
              <Grid cols={3}>
                <Field label="Small heading" value={d.industries.kicker} onChange={(v) => set({ ...d, industries: { ...d.industries, kicker: v } })} />
                <Field label="Title" value={d.industries.title} onChange={(v) => set({ ...d, industries: { ...d.industries, title: v } })} />
                <Field label="Intro" value={d.industries.intro} onChange={(v) => set({ ...d, industries: { ...d.industries, intro: v } })} />
              </Grid>
            </Card>

            <Card title="How we work">
              <Grid>
                <Field label="Small heading" value={d.process.kicker} onChange={(v) => set({ ...d, process: { ...d.process, kicker: v } })} />
                <Field label="Title" value={d.process.title} onChange={(v) => set({ ...d, process: { ...d.process, title: v } })} />
              </Grid>
              <ListEditor
                items={d.process.items}
                onChange={(items) => set({ ...d, process: { ...d.process, items } })}
                addLabel="Add step"
                itemTitle={(s, i) => `Step ${i + 1}: ${s.title}`}
                newItem={() => ({ title: "New step", desc: "", icon: "Rocket" })}
                render={(s, up) => (
                  <div className="space-y-3">
                    <Grid>
                      <Field label="Title" value={s.title} onChange={(v) => up({ title: v })} />
                      <IconSelect value={s.icon} onChange={(v) => up({ icon: v })} />
                    </Grid>
                    <Field label="Description" type="textarea" value={s.desc} onChange={(v) => up({ desc: v })} />
                  </div>
                )}
              />
            </Card>

            <Card title="Technology stack">
              <Grid>
                <Field label="Small heading" value={d.tech.kicker} onChange={(v) => set({ ...d, tech: { ...d.tech, kicker: v } })} />
                <Field label="Title" value={d.tech.title} onChange={(v) => set({ ...d, tech: { ...d.tech, title: v } })} />
              </Grid>
              <ListEditor
                items={d.tech.groups}
                onChange={(groups) => set({ ...d, tech: { ...d.tech, groups } })}
                addLabel="Add group"
                itemTitle={(g) => g.group}
                newItem={() => ({ group: "New group", items: [] })}
                render={(g, up) => (
                  <Grid>
                    <Field label="Group name" value={g.group} onChange={(v) => up({ group: v })} />
                    <LinesField label="Technologies" value={g.items} onChange={(items) => up({ items })} />
                  </Grid>
                )}
              />
            </Card>

            <Card title="Call to action">
              <Grid>
                <Field label="Title" value={d.cta.title} onChange={(v) => set({ ...d, cta: { ...d.cta, title: v } })} />
                <Field label="Text" value={d.cta.text} onChange={(v) => set({ ...d, cta: { ...d.cta, text: v } })} />
                <Field label="Button text" value={d.cta.label} onChange={(v) => set({ ...d, cta: { ...d.cta, label: v } })} />
                <Field label="Button link" value={d.cta.to} onChange={(v) => set({ ...d, cta: { ...d.cta, to: v } })} />
              </Grid>
            </Card>
          </div>
        );
      }}
    </DocEditor>
  );
}

/* ───────────── Services ───────────── */
export function ServicesEditor({ admin }: { admin: AdminActions }) {
  return (
    <DocEditor
      docKey="services" title="Services"
      description="Add, edit, delete, reorder and switch services on or off. Inactive services disappear from the website."
      admin={admin}
      prepare={(d) => ({ items: renumber(d.items) })}
    >
      {(d, set) => (
        <ListEditor<ServiceItem>
          items={d.items}
          onChange={(items) => set({ items })}
          addLabel="Add service"
          confirmDelete="Delete this service from the website?"
          itemTitle={(s, i) => `${i + 1}. ${s.name}${s.active === false ? " (inactive)" : ""}`}
          newItem={() => ({ id: uniqueId("new-service", d.items.map((x) => x.id)), name: "New service", shortDesc: "", icon: "Code", imageUrl: "", features: [], techStack: [], active: true, order: d.items.length + 1 })}
          render={(s, up) => (
            <div className="space-y-3">
              <Grid>
                <Field label="Service name" value={s.name} onChange={(v) => up({ name: v })} />
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 block mb-1">Page address</span>
                  <code className="block text-xs text-slate-600 dark:text-slate-300 py-2.5 break-all">/services/{s.id}</code>
                </div>
                <IconSelect value={s.icon} onChange={(v) => up({ icon: v })} />
                <Field label="Image URL (optional)" type="url" value={s.imageUrl} onChange={(v) => up({ imageUrl: v })} hint="Shown instead of the icon." />
              </Grid>
              <Field label="Description" type="textarea" value={s.shortDesc} onChange={(v) => up({ shortDesc: v })} />
              <Grid>
                <LinesField label="What you get" value={s.features} onChange={(features) => up({ features })} />
                <LinesField label="Technology" value={s.techStack} onChange={(techStack) => up({ techStack })} />
              </Grid>
              <Toggle label={s.active !== false ? "Active (shown on website)" : "Inactive (hidden)"} checked={s.active !== false} onChange={(v) => up({ active: v })} />
            </div>
          )}
        />
      )}
    </DocEditor>
  );
}

/* ───────────── Industries (public "projects": industry name + one general line) ───────────── */
export function IndustriesEditor({ admin }: { admin: AdminActions }) {
  return (
    <DocEditor
      docKey="industries" title="Industries"
      description="The industries shown on the home page and footer. Keep the copy general: industry name and one line only."
      admin={admin}
      prepare={(d) => ({ items: renumber(d.items) })}
    >
      {(d, set) => (
        <ListEditor<IndustryItem>
          items={d.items}
          onChange={(items) => set({ items })}
          addLabel="Add industry"
          confirmDelete="Delete this industry from the website?"
          itemTitle={(s, i) => `${i + 1}. ${s.name}${s.active === false ? " (inactive)" : ""}`}
          newItem={() => ({ id: uniqueId("new-industry", d.items.map((x) => x.id)), name: "New industry", line: "", icon: "Briefcase", imageUrl: "", category: "", active: true, order: d.items.length + 1 })}
          render={(s, up) => (
            <div className="space-y-3">
              <Grid>
                <Field label="Industry name" value={s.name} onChange={(v) => up({ name: v })} />
                <IconSelect value={s.icon} onChange={(v) => up({ icon: v })} />
                <Field label="Logo / image URL (optional)" type="url" value={s.imageUrl} onChange={(v) => up({ imageUrl: v })} hint="Shown instead of the icon." />
                <Field label="Category (admin note)" value={s.category} onChange={(v) => up({ category: v })} hint="For your own grouping. Not shown publicly." />
              </Grid>
              <Field label="One general line" type="textarea" value={s.line} onChange={(v) => up({ line: v })} />
              <Toggle label={s.active !== false ? "Active (shown on website)" : "Inactive (hidden)"} checked={s.active !== false} onChange={(v) => up({ active: v })} />
            </div>
          )}
        />
      )}
    </DocEditor>
  );
}

/* ───────────── About / company ───────────── */
export function AboutEditor({ admin }: { admin: AdminActions }) {
  return (
    <DocEditor docKey="about" title="About / company" description="Company story, vision, mission, founder and images." admin={admin}>
      {(d, set) => (
        <div className="space-y-5">
          <Card title="Page heading">
            <Grid>
              <Field label="Small heading" value={d.kicker} onChange={(v) => set({ ...d, kicker: v })} />
              <Field label="Title" value={d.title} onChange={(v) => set({ ...d, title: v })} />
            </Grid>
            <Field label="Intro" value={d.intro} onChange={(v) => set({ ...d, intro: v })} />
          </Card>
          <Card title="Company information (story)">
            <Grid>
              <Field label="Small heading" value={d.storyKicker} onChange={(v) => set({ ...d, storyKicker: v })} />
              <Field label="Title" value={d.storyTitle} onChange={(v) => set({ ...d, storyTitle: v })} />
              <Field label="Image URL (optional)" type="url" value={d.imageUrl} onChange={(v) => set({ ...d, imageUrl: v })} hint={IMG_HINT} />
            </Grid>
            <LinesField label="Paragraphs" value={d.storyParagraphs} onChange={(storyParagraphs) => set({ ...d, storyParagraphs })} hint="One paragraph per line." />
          </Card>
          <Card title="Vision, mission and strategy cards">
            <ListEditor
              items={d.cards}
              onChange={(cards) => set({ ...d, cards })}
              addLabel="Add card"
              itemTitle={(c) => c.title}
              newItem={() => ({ title: "New card", desc: "", icon: "Award" })}
              render={(c, up) => (
                <div className="space-y-3">
                  <Grid>
                    <Field label="Title" value={c.title} onChange={(v) => up({ title: v })} />
                    <IconSelect value={c.icon} onChange={(v) => up({ icon: v })} />
                  </Grid>
                  <Field label="Text" type="textarea" value={c.desc} onChange={(v) => up({ desc: v })} />
                </div>
              )}
            />
          </Card>
          <Card title="Founder">
            <Grid>
              <Field label="Small heading" value={d.founder.heading} onChange={(v) => set({ ...d, founder: { ...d.founder, heading: v } })} />
              <Field label="Title" value={d.founder.title} onChange={(v) => set({ ...d, founder: { ...d.founder, title: v } })} />
              <Field label="Name" value={d.founder.name} onChange={(v) => set({ ...d, founder: { ...d.founder, name: v } })} hint="Empty hides the founder block." />
              <Field label="Role" value={d.founder.role} onChange={(v) => set({ ...d, founder: { ...d.founder, role: v } })} />
              <Field label="Photo URL (optional)" type="url" value={d.founder.imageUrl} onChange={(v) => set({ ...d, founder: { ...d.founder, imageUrl: v } })} />
            </Grid>
          </Card>
          <Card title="Technology foundation">
            <Field label="Heading" value={d.techHeading} onChange={(v) => set({ ...d, techHeading: v })} />
            <ListEditor
              items={d.tech}
              onChange={(tech) => set({ ...d, tech })}
              addLabel="Add item"
              itemTitle={(t) => t.name}
              newItem={() => ({ name: "New item", desc: "" })}
              render={(t, up) => (
                <Grid>
                  <Field label="Name" value={t.name} onChange={(v) => up({ name: v })} />
                  <Field label="Description" value={t.desc} onChange={(v) => up({ desc: v })} />
                </Grid>
              )}
            />
          </Card>
          <Card title="Closing call to action">
            <Field label="Title" value={d.ctaTitle} onChange={(v) => set({ ...d, ctaTitle: v })} />
          </Card>
        </div>
      )}
    </DocEditor>
  );
}

/* ───────────── Contact ───────────── */
export function ContactEditor({ admin }: { admin: AdminActions }) {
  return (
    <DocEditor docKey="contact" title="Contact" description="Address, email, phone, map and contact form settings." admin={admin}>
      {(d, set) => (
        <div className="space-y-5">
          <Card title="Contact details">
            <Grid>
              <Field label="Email" type="email" value={d.email} onChange={(v) => set({ ...d, email: v })} />
              <Field label="Phone" value={d.phone} onChange={(v) => set({ ...d, phone: v })} hint="Empty hides the phone number." />
              <Field label="Location line (header bar)" value={d.locationLine} onChange={(v) => set({ ...d, locationLine: v })} />
              <Field label="Map embed URL" type="url" value={d.mapEmbedUrl} onChange={(v) => set({ ...d, mapEmbedUrl: v })} hint="In Google Maps choose Share → Embed a map and paste only the src link (starts with https://www.google.com/maps/embed?). Empty hides the map." />
            </Grid>
            <LinesField label="Address" value={d.addressLines} onChange={(addressLines) => set({ ...d, addressLines })} hint="One address line per row." />
          </Card>
          <Card title="Page text">
            <Grid>
              <Field label="Small heading" value={d.kicker} onChange={(v) => set({ ...d, kicker: v })} />
              <Field label="Title" value={d.title} onChange={(v) => set({ ...d, title: v })} />
            </Grid>
            <Field label="Intro" type="textarea" value={d.intro} onChange={(v) => set({ ...d, intro: v })} />
          </Card>
          <Card title="Contact form">
            <Toggle label={d.formEnabled ? "Form is ON (visitors can send messages)" : "Form is OFF (visitors see the message below)"} checked={d.formEnabled} onChange={(v) => set({ ...d, formEnabled: v })} />
            <Grid>
              <Field label="Form heading" value={d.formTitle} onChange={(v) => set({ ...d, formTitle: v })} />
              <Field label="Message after sending" value={d.successMessage} onChange={(v) => set({ ...d, successMessage: v })} />
            </Grid>
            <Field label="Message shown when the form is OFF" type="textarea" value={d.disabledMessage} onChange={(v) => set({ ...d, disabledMessage: v })} />
          </Card>
          <Card title="FAQ">
            <ListEditor
              items={d.faq}
              onChange={(faq) => set({ ...d, faq })}
              addLabel="Add question"
              itemTitle={(f) => f.q}
              newItem={() => ({ q: "New question", a: "" })}
              render={(f, up) => (
                <div className="space-y-3">
                  <Field label="Question" value={f.q} onChange={(v) => up({ q: v })} />
                  <Field label="Answer" type="textarea" value={f.a} onChange={(v) => up({ a: v })} />
                </div>
              )}
            />
          </Card>
          <p className="text-xs text-slate-500">Social media links are managed under “Website”.</p>
        </div>
      )}
    </DocEditor>
  );
}

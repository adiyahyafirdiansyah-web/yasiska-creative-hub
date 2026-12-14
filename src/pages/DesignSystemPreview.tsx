import { useState, type ReactNode } from "react";
import {
  Badge,
  Button,
  Card,
  Input,
  Textarea,
} from "../components/ui";

const palette = [
  { name: "White", token: "color-white", hex: "#FFFFFF" },
  { name: "Warm white", token: "color-warm-white", hex: "#F8F7F4" },
  { name: "Ink", token: "color-ink", hex: "#292929" },
  { name: "Muted", token: "color-muted", hex: "#77736F" },
  { name: "Border", token: "color-border", hex: "#EAE7E2" },
  { name: "Orange light", token: "color-orange-light", hex: "#F4C39E" },
  { name: "Orange", token: "color-orange", hex: "#E99A61" },
  { name: "Orange deep", token: "color-orange-deep", hex: "#C9763D" },
];

function Section({
  children,
  number,
  title,
}: {
  children: ReactNode;
  number: string;
  title: string;
}) {
  const headingId = `preview-${number}`;

  return (
    <section
      aria-labelledby={headingId}
      className="grid gap-5 border-t border-border py-8 sm:gap-8 sm:py-10 lg:grid-cols-[minmax(160px,0.7fr)_2fr]"
    >
      <h2
        className="font-editorial text-heading-xl text-ink"
        id={headingId}
      >
        <span className="mb-2 block font-sans text-xs font-bold uppercase tracking-[0.16em] text-muted">
          {number} / Preview
        </span>
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export function DesignSystemPreview() {
  const [buttonMessage, setButtonMessage] = useState("");

  return (
    <main className="page-container pb-12 sm:pb-20">
      <header className="border-b border-border py-8 sm:py-10">
        <p className="text-sm font-bold tracking-wide text-ink">
          Yasiska Creative Hub
          <span className="px-2 text-muted">/</span>
          <span className="font-normal text-muted">Design system preview</span>
        </p>
        <div className="grid gap-4 pt-10 sm:pt-14 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <h1 className="max-w-3xl font-editorial text-display text-ink">
            A visual language for creative work.
          </h1>
          <p className="max-w-md text-base leading-7 text-muted">
            A small reference for the colors, type, and interface pieces used
            throughout Yasiska Creative Hub.
          </p>
        </div>
      </header>

      <Section number="01" title="Color palette">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {palette.map((color) => (
            <Card className="overflow-hidden p-0" key={color.token}>
              <div
                aria-label={`${color.name}, ${color.hex}`}
                className="h-16 border-b border-border sm:h-20"
                role="img"
                style={{ backgroundColor: color.hex }}
              />
              <div className="p-3">
                <p className="text-sm font-bold text-ink">{color.name}</p>
                <p className="mt-1 text-xs text-muted">
                  {color.hex} · {color.token}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section number="02" title="Typography">
        <Card className="grid gap-6 sm:grid-cols-2 sm:items-end">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">
              Playfair Display · Editorial
            </p>
            <p className="font-editorial text-4xl leading-tight text-ink sm:text-5xl">
              A space to imagine
            </p>
          </div>
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">
              Manrope · Interface
            </p>
            <p className="text-heading-lg font-semibold text-ink">
              Clear, considered, readable.
            </p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Body copy, navigation, labels, and supporting text.
            </p>
          </div>
        </Card>
      </Section>

      <Section number="03" title="Buttons">
        <Card className="flex flex-wrap items-center gap-3">
          <Button onClick={() => setButtonMessage("Primary button selected.")}>
            Primary button
          </Button>
          <Button
            onClick={() => setButtonMessage("Secondary button selected.")}
            variant="secondary"
          >
            Secondary button
          </Button>
          <span aria-live="polite" className="w-full text-sm text-muted">
            {buttonMessage}
          </span>
        </Card>
      </Section>

      <Section number="04" title="Input & textarea">
        <Card className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Text input"
            placeholder="A considered title"
          />
          <Textarea
            label="Textarea"
            placeholder="A few clear sentences..."
            rows={4}
          />
        </Card>
      </Section>

      <Section number="05" title="Example project card">
        <Card as="article" className="overflow-hidden p-0">
          <div className="grid sm:grid-cols-[minmax(180px,0.8fr)_1.2fr]">
            <div
              aria-hidden="true"
              className="flex min-h-48 items-center justify-center bg-warm-white p-6 sm:min-h-64"
            >
              <div className="grid aspect-square w-36 grid-cols-2 gap-2 border border-border bg-white p-3 sm:w-44">
                <span className="bg-ink" />
                <span className="bg-orange-light" />
                <span className="col-span-2 bg-orange" />
              </div>
            </div>
            <div className="flex flex-col items-start justify-center p-5 sm:p-8">
              <Badge variant="neutral">Sample project</Badge>
              <h3 className="mt-4 font-editorial text-heading-xl text-ink">
                Form study — 01
              </h3>
              <p className="mt-2 text-sm text-muted">
                Typography · Example studio
              </p>
              <p className="mt-4 max-w-md text-sm leading-6 text-muted">
                A neutral example of how a project card can pair a visual with
                clear, quiet metadata.
              </p>
            </div>
          </div>
        </Card>
      </Section>

      <Section number="06" title="Status badges">
        <Card className="flex flex-wrap items-center gap-2">
          <Badge variant="success">Approved</Badge>
          <Badge variant="pending">Pending</Badge>
          <Badge variant="revision">Revision</Badge>
          <Badge variant="rejected">Rejected</Badge>
          <Badge variant="neutral">Draft</Badge>
        </Card>
      </Section>

      <footer className="border-t border-border pt-5 text-xs text-muted">
        Temporary visual preview · Yasiska Creative Hub
      </footer>
    </main>
  );
}

import * as React from "react";
import { Body, Button, Container, Head, Heading, Hr, Html, Preview, Section, Text } from "@react-email/components";
import type { TemplateEntry } from "./registry";
import { EMAIL_FONT, et, greeting, resolveEmailLang } from "../email-i18n";

interface Props {
  name?: string; orderNumber?: string; courier?: string; trackingNumber?: string; trackUrl?: string;
  statusLink?: string; items?: string[]; corrected?: boolean; lang?: string;
}

function OrderShipped({ name, orderNumber, courier = "the courier", trackingNumber, trackUrl, statusLink, items = [], corrected, lang }: Props) {
  return (
    <Html lang={resolveEmailLang(lang)} dir="ltr">
      <Head />
      <Preview>{corrected ? et(lang, "sPrevFix", { n: orderNumber }) : et(lang, "sPrev", { n: orderNumber, c: courier })}</Preview>
      <Body style={s.body}>
        <Container style={s.container}>
          <Text style={s.brand}>KOPI MALAY × ROUTE 1</Text>
          <Heading style={s.heading}>{corrected ? et(lang, "sHeadFix") : et(lang, "sHead")}</Heading>
          <Text>{greeting(lang, name)}</Text>
          <Text>{corrected ? et(lang, "sBodyFix", { n: orderNumber }) : et(lang, "sBody", { n: orderNumber, c: courier })}</Text>
          <Section style={s.box}>
            <Text style={s.label}>{et(lang, "courier")}</Text>
            <Text style={s.value}>{courier}</Text>
            <Text style={s.label}>{et(lang, "tracking")}</Text>
            <Text style={s.tracking}>{trackingNumber}</Text>
            {trackUrl && <Button href={trackUrl} style={s.button}>{et(lang, "trackOn", { c: courier })}</Button>}
          </Section>
          <Text style={s.muted}>{et(lang, "firstScan", { c: courier })}</Text>
          {items.length > 0 && (
            <>
              <Hr style={s.hr} />
              <Text style={s.label}>{et(lang, "inParcel")}</Text>
              {items.map((i, idx) => <Text key={idx} style={s.item}>• {i}</Text>)}
            </>
          )}
          {statusLink && (
            <>
              <Hr style={s.hr} />
              <Text style={s.muted}>{et(lang, "seeFull")} <a href={statusLink} style={s.link}>{et(lang, "view")}</a></Text>
            </>
          )}
        </Container>
      </Body>
    </Html>
  );
}

const s = {
  body: { backgroundColor: "#ffffff", color: "#252525", fontFamily: EMAIL_FONT },
  container: { maxWidth: "520px", padding: "32px 24px" },
  brand: { fontSize: "12px", fontWeight: 700, color: "#555555" },
  heading: { fontFamily: EMAIL_FONT, fontSize: "26px", fontWeight: 700 },
  box: { border: "2px solid #111111", borderRadius: "8px", padding: "16px 18px", margin: "16px 0" },
  label: { fontSize: "12px", color: "#555555", margin: "6px 0 0", textTransform: "uppercase" as const, letterSpacing: "0.05em" },
  value: { fontSize: "16px", fontWeight: 700, margin: "2px 0 0" },
  tracking: { fontFamily: "'Courier New', monospace", fontSize: "20px", fontWeight: 700, margin: "2px 0 14px", wordBreak: "break-all" as const },
  button: { backgroundColor: "#111111", color: "#ffffff", borderRadius: "6px", padding: "12px 20px", fontWeight: 700, textDecoration: "none" },
  item: { margin: "2px 0", fontSize: "14px" },
  hr: { borderColor: "#e5e5e5", margin: "20px 0" },
  muted: { color: "#555555", fontSize: "12px", lineHeight: "18px" },
  link: { color: "#111111", fontWeight: 700 },
};

export const template = {
  component: OrderShipped,
  subject: (d: Record<string, any>) => et(d["lang"], d["corrected"] ? "sSubjFix" : "sSubj", { n: d["orderNumber"] ?? "" }),
  displayName: "Order shipped (tracking number)",
  previewData: {
    name: "AHMAD BIN ALI", orderNumber: "KM-12345", courier: "J&T Express", trackingNumber: "630012345678",
    trackUrl: "https://www.jtexpress.my/tracking/630012345678", statusLink: "https://kopimalay.com/order-success?ref=KM-12345&t=example",
    items: ["Route 1 Official Jersey (Size L) × 1", "8×8cm Sticker × 3"], corrected: false,
  },
} satisfies TemplateEntry;

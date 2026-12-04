import * as React from "react";
import { Body, Button, Container, Head, Heading, Html, Preview, Text } from "@react-email/components";
import type { TemplateEntry } from "./registry";
import { EMAIL_FONT, et, greeting, resolveEmailLang } from "../email-i18n";

interface Props { name?: string; orderNumber?: string; link?: string; lang?: string }

function OrderTrackingLink({ name, orderNumber, link, lang }: Props) {
  return (
    <Html lang={resolveEmailLang(lang)} dir="ltr">
      <Head />
      <Preview>{et(lang, "tPrev", { n: orderNumber })}</Preview>
      <Body style={s.body}>
        <Container style={s.container}>
          <Text style={s.brand}>KOPI MALAY × ROUTE 1</Text>
          <Heading style={s.heading}>{et(lang, "tHead")}</Heading>
          <Text>{greeting(lang, name)}</Text>
          <Text>{et(lang, "tBody", { n: orderNumber })}</Text>
          {link && <Button href={link} style={s.button}>{et(lang, "view")}</Button>}
          <Text style={s.muted}>{et(lang, "copyLink")} {link}</Text>
          <Text style={s.muted}>{et(lang, "tIgnore")}</Text>
        </Container>
      </Body>
    </Html>
  );
}

const s = {
  body: { backgroundColor: "#ffffff", color: "#252525", fontFamily: EMAIL_FONT },
  container: { maxWidth: "520px", padding: "32px 24px" },
  brand: { fontSize: "12px", fontWeight: 700, color: "#555555" },
  heading: { fontSize: "26px", fontWeight: 700 },
  button: { backgroundColor: "#111111", color: "#ffffff", borderRadius: "6px", padding: "12px 20px", fontWeight: 700, textDecoration: "none" },
  muted: { color: "#555555", fontSize: "12px", lineHeight: "18px", wordBreak: "break-all" as const },
};

export const template = {
  component: OrderTrackingLink,
  subject: (d: Record<string, any>) => et(d["lang"], "tSubj", { n: d["orderNumber"] ?? "" }),
  displayName: "Order tracking link (track page request)",
  previewData: { name: "Ahmad", orderNumber: "KM-12345", link: "https://kopimalay.com/order-success?ref=KM-12345&t=example" },
} satisfies TemplateEntry;

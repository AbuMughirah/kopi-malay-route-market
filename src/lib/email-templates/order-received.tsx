import * as React from "react";
import { Body, Button, Container, Head, Heading, Html, Preview, Text } from "@react-email/components";
import type { TemplateEntry } from "./registry";
import { EMAIL_FONT, et, greeting, resolveEmailLang } from "../email-i18n";

interface Props { name?: string; orderNumber?: string; total?: string; link?: string; lang?: string }

function OrderReceived({ name, orderNumber, total, link, lang }: Props) {
  return (
    <Html lang={resolveEmailLang(lang)} dir="ltr">
      <Head />
      <Preview>{et(lang, "rPrev", { n: orderNumber })}</Preview>
      <Body style={s.body}>
        <Container style={s.container}>
          <Text style={s.brand}>KOPI MALAY × ROUTE 1</Text>
          <Heading style={s.heading}>{et(lang, "rHead")}</Heading>
          <Text>{greeting(lang, name)}</Text>
          <Text>{et(lang, "rBody", { n: orderNumber, total: total ? ` (${total})` : "" })}</Text>
          <Text>{et(lang, "rBody2")}</Text>
          {link && <Button href={link} style={s.button}>{et(lang, "view")}</Button>}
          <Text style={s.muted}>{et(lang, "copyLink")} {link}</Text>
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
  button: { backgroundColor: "#111111", color: "#ffffff", borderRadius: "6px", padding: "12px 20px", fontWeight: 700, textDecoration: "none" },
  muted: { color: "#555555", fontSize: "12px", lineHeight: "18px", wordBreak: "break-all" as const },
};

export const template = {
  component: OrderReceived,
  subject: (d: Record<string, any>) => et(d["lang"], "rSubj", { n: d["orderNumber"] ?? "" }),
  displayName: "Order received (guest tracking link)",
  previewData: { name: "Ahmad", orderNumber: "KM-12345", total: "RM 45.00", link: "https://kopimalay.com/order-success?ref=KM-12345&t=example" },
} satisfies TemplateEntry;

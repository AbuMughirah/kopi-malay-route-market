/** Customer email copy in EN/MS/TH. Product names and sizes stay in catalog English. */
export type EmailLang = "en" | "ms" | "th";
export const EMAIL_LANGS = ["en", "ms", "th"] as const;

/** Saved checkout language wins; older orders without one fall back by currency (THB → Thai, else English). */
export function resolveEmailLang(saved: unknown, currency?: string | null): EmailLang {
  if (saved === "en" || saved === "ms" || saved === "th") return saved;
  return currency === "thb" ? "th" : "en";
}

const f = (s: string, v: Record<string, string | number | undefined>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

const C = {
  en: {
    hi: "Hi {name},", hiAnon: "Hi there,", view: "View order status", copyLink: "If the button doesn't work, copy this link into your browser:",
    rSubj: "Order {n} received — Kopi Malay", rPrev: "We received order {n} — track its status anytime", rHead: "Order received",
    rBody: "Thanks for your order {n}{total}. We're checking your payment proof now — your order is Pending Verification.",
    rBody2: "When your parcel ships, we'll email you the courier tracking number. Use the button below anytime to see your order's latest status. Keep this email: the link is private to you.",
    sSubj: "Order {n} has shipped — Kopi Malay", sSubjFix: "Updated tracking for order {n} — Kopi Malay",
    sPrev: "Order {n} has shipped — track it with {c}", sPrevFix: "Updated tracking number for order {n}",
    sHead: "Your order has shipped!", sHeadFix: "Updated tracking number",
    sBody: "Good news — order {n} has left our shop in Tak and is on its way to you with {c}.",
    sBodyFix: "We've corrected the tracking number for order {n}. Please use the new number below — the earlier one won't show your parcel.",
    courier: "Courier", tracking: "Tracking number", trackOn: "Track on {c}",
    firstScan: "The first courier scan can take up to 24 hours to appear. Delivery updates come straight from {c}, so you can check anytime without messaging us.",
    inParcel: "In this parcel", seeFull: "See your full order anytime (keep this link private):", more: "+{m} more items", more1: "+1 more item", size: "Size",
    tSubj: "Your status link for order {n} — Kopi Malay", tPrev: "Your private status link for order {n}", tHead: "Track your order",
    tBody: "Someone asked to track order {n} on our website. Use the button below to see its latest status and courier tracking number. The link is private to you — please don't share it.",
    tIgnore: "Didn't ask for this? You can ignore this email — nobody else can see your order without this link.",
  },
  ms: {
    hi: "Hai {name},", hiAnon: "Hai,", view: "Lihat status pesanan", copyLink: "Jika butang tidak berfungsi, salin pautan ini ke pelayar anda:",
    rSubj: "Pesanan {n} diterima — Kopi Malay", rPrev: "Kami telah menerima pesanan {n} — semak statusnya bila-bila masa", rHead: "Pesanan diterima",
    rBody: "Terima kasih atas pesanan {n}{total}. Kami sedang menyemak bukti pembayaran anda — pesanan anda kini Menunggu Pengesahan.",
    rBody2: "Apabila bungkusan dihantar, kami akan e-melkan nombor penjejakan kurier. Gunakan butang di bawah bila-bila masa untuk melihat status terkini pesanan anda. Simpan e-mel ini: pautan ini adalah peribadi untuk anda.",
    sSubj: "Pesanan {n} telah dihantar — Kopi Malay", sSubjFix: "Nombor penjejakan dikemas kini untuk pesanan {n} — Kopi Malay",
    sPrev: "Pesanan {n} telah dihantar — jejak melalui {c}", sPrevFix: "Nombor penjejakan dikemas kini untuk pesanan {n}",
    sHead: "Pesanan anda telah dihantar!", sHeadFix: "Nombor penjejakan dikemas kini",
    sBody: "Berita baik — pesanan {n} telah meninggalkan kedai kami di Tak dan sedang dalam perjalanan kepada anda melalui {c}.",
    sBodyFix: "Kami telah membetulkan nombor penjejakan untuk pesanan {n}. Sila gunakan nombor baharu di bawah — nombor sebelum ini tidak akan menunjukkan bungkusan anda.",
    courier: "Kurier", tracking: "Nombor penjejakan", trackOn: "Jejak di {c}",
    firstScan: "Imbasan pertama kurier mungkin mengambil masa sehingga 24 jam untuk dipaparkan. Kemas kini penghantaran datang terus daripada {c}, jadi anda boleh menyemak bila-bila masa tanpa menghubungi kami.",
    inParcel: "Dalam bungkusan ini", seeFull: "Lihat pesanan penuh anda bila-bila masa (rahsiakan pautan ini):", more: "+{m} item lagi", more1: "+1 item lagi", size: "Saiz",
    tSubj: "Pautan status pesanan {n} anda — Kopi Malay", tPrev: "Pautan status peribadi untuk pesanan {n}", tHead: "Jejak pesanan anda",
    tBody: "Seseorang telah meminta untuk menjejak pesanan {n} di laman web kami. Gunakan butang di bawah untuk melihat status terkini dan nombor penjejakan kurier. Pautan ini peribadi untuk anda — sila jangan kongsikan.",
    tIgnore: "Tidak membuat permintaan ini? Anda boleh abaikan e-mel ini — tiada sesiapa boleh melihat pesanan anda tanpa pautan ini.",
  },
  th: {
    hi: "สวัสดีคุณ {name}", hiAnon: "สวัสดีค่ะ", view: "ดูสถานะคำสั่งซื้อ", copyLink: "หากปุ่มใช้งานไม่ได้ กรุณาคัดลอกลิงก์นี้ไปเปิดในเบราว์เซอร์:",
    rSubj: "ได้รับคำสั่งซื้อ {n} แล้ว — Kopi Malay", rPrev: "เราได้รับคำสั่งซื้อ {n} แล้ว — ตรวจสอบสถานะได้ตลอดเวลา", rHead: "ได้รับคำสั่งซื้อแล้ว",
    rBody: "ขอบคุณสำหรับคำสั่งซื้อ {n}{total} เรากำลังตรวจสอบหลักฐานการชำระเงิน — คำสั่งซื้อของคุณอยู่ในสถานะรอการตรวจสอบ",
    rBody2: "เมื่อพัสดุถูกจัดส่ง เราจะส่งเลขพัสดุให้ทางอีเมล กดปุ่มด้านล่างเพื่อดูสถานะล่าสุดได้ตลอดเวลา กรุณาเก็บอีเมลนี้ไว้ ลิงก์นี้เป็นลิงก์ส่วนตัวของคุณ",
    sSubj: "คำสั่งซื้อ {n} จัดส่งแล้ว — Kopi Malay", sSubjFix: "อัปเดตเลขพัสดุของคำสั่งซื้อ {n} — Kopi Malay",
    sPrev: "คำสั่งซื้อ {n} จัดส่งแล้ว — ติดตามกับ {c}", sPrevFix: "อัปเดตเลขพัสดุของคำสั่งซื้อ {n}",
    sHead: "คำสั่งซื้อของคุณจัดส่งแล้ว!", sHeadFix: "อัปเดตเลขพัสดุ",
    sBody: "ข่าวดี — คำสั่งซื้อ {n} ออกจากร้านของเราที่ตากแล้ว และกำลังเดินทางถึงคุณผ่าน {c}",
    sBodyFix: "เราได้แก้ไขเลขพัสดุของคำสั่งซื้อ {n} กรุณาใช้เลขใหม่ด้านล่าง — เลขเดิมจะไม่แสดงพัสดุของคุณ",
    courier: "ขนส่ง", tracking: "เลขพัสดุ", trackOn: "ติดตามที่ {c}",
    firstScan: "การสแกนครั้งแรกของขนส่งอาจใช้เวลาถึง 24 ชั่วโมง ข้อมูลการจัดส่งมาจาก {c} โดยตรง คุณจึงตรวจสอบได้ตลอดเวลาโดยไม่ต้องติดต่อเรา",
    inParcel: "สินค้าในพัสดุนี้", seeFull: "ดูคำสั่งซื้อทั้งหมดได้ตลอดเวลา (กรุณาเก็บลิงก์นี้เป็นความลับ):", more: "+อีก {m} รายการ", more1: "+อีก 1 รายการ", size: "ไซซ์",
    tSubj: "ลิงก์สถานะคำสั่งซื้อ {n} — Kopi Malay", tPrev: "ลิงก์สถานะส่วนตัวของคำสั่งซื้อ {n}", tHead: "ติดตามคำสั่งซื้อ",
    tBody: "มีการขอติดตามคำสั่งซื้อ {n} บนเว็บไซต์ของเรา กดปุ่มด้านล่างเพื่อดูสถานะล่าสุดและเลขพัสดุ ลิงก์นี้เป็นลิงก์ส่วนตัว — กรุณาอย่าแชร์",
    tIgnore: "ไม่ได้ขอใช่ไหม? คุณไม่ต้องทำอะไร — ไม่มีใครเห็นคำสั่งซื้อของคุณได้หากไม่มีลิงก์นี้",
  },
} satisfies Record<EmailLang, Record<string, string>>;

export type EmailKey = keyof typeof C.en;
/** Copy lookup with {placeholder} filling; unknown languages use English. */
export function et(lang: unknown, key: EmailKey, v: Record<string, string | number | undefined> = {}): string {
  const l = resolveEmailLang(lang, null);
  return f(C[l][key], v);
}
export function greeting(lang: unknown, name?: string) { return name ? et(lang, "hi", { name }) : et(lang, "hiAnon"); }
/** Fonts with Thai fallbacks, since email clients drop web fonts. */
export const EMAIL_FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Noto Sans Thai', Thonburi, Arial, sans-serif";

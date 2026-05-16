const config = {
  // ─── Client identity ──────────────────────────────────────────────────────
  salonName: "Giulia Beauty Salon",
  formTitle: "استمارة نقاط الانطلاق",

  // ─── Colors ───────────────────────────────────────────────────────────────
  colors: {
    background: "#f5f4f0",   // page background
    header: "#1a1a2e",       // top banner
    accent: "#C9A84C",       // gold highlights, button, borders
  },

  // ─── Success message (shown after submit) ─────────────────────────────────
  successMessage:
    "توصلنا باستمارتك — غادي نتواصلو معاك خلال 24 ساعة",

  // ─── Required fields ──────────────────────────────────────────────────────
  // These are always mandatory; validation messages are in Arabic
  requiredFields: {
    full_name: "الاسم الكامل مطلوب",
    phone: "رقم الهاتف مطلوب",
    email: "البريد الإلكتروني مطلوب",
    salon_address: "عنوان الصالون مطلوب",
  },
}

export default config

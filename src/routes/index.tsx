import { createFileRoute } from "@tanstack/react-router";
import ZynqorLanding from "@/components/ZynqorLanding";

export const Route = createFileRoute("/")({
  component: ZynqorLanding,
  head: () => ({
    meta: [
      { title: "Zynqor — العرض التقني | تطبيق الذكاء الاصطناعي للتشطيب" },
      {
        name: "description",
        content:
          "عرض تقني تفاعلي من Zynqor: منصة ذكاء اصطناعي لتشطيب وتأثيث الشقق في مصر — Flutter, Laravel, pgvector, Gemini.",
      },
      { property: "og:title", content: "Zynqor — العرض التقني" },
      { property: "og:description", content: "عرض تقني تفاعلي بدلاً من PDF تقليدي." },
      { property: "og:type", content: "website" },
    ],
  }),
});

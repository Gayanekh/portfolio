import type { Metadata } from "next";
import AllWork from "@/components/gayane/AllWork";

// Every project in the portfolio's Work gallery, on one page.
const TITLE = "All work — Gayane Khachatryan";

export const metadata: Metadata = { title: TITLE, openGraph: { title: TITLE } };

export default function WorkPage() {
  return <AllWork />;
}

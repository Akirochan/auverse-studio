"use client";
import dynamic from "next/dynamic";

// The studio reads localStorage and measures text on a canvas, so it only renders in the browser.
const Studio = dynamic(() => import("../src/components/shell/Studio"), {
  ssr: false,
  loading: () => <p className="p-6">Loading studio…</p>,
});

export default function Page() {
  return <Studio />;
}

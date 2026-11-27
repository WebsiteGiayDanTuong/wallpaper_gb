import { notFound } from "next/navigation";

// Unknown paths land here so the localized not-found page (and its layout) is used.
export default function CatchAllPage() {
  notFound();
}

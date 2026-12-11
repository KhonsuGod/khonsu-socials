import { redirect } from "next/navigation";
import { founderProfile } from "@/data/seed/founder";

export default function HomePage() {
  redirect(`/${founderProfile.username}`);
}

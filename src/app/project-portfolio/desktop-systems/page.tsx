import { redirect } from "next/navigation";

/** Old route, kept so existing links still work. */
export default function DesktopSystemsRedirect() {
  redirect("/work");
}

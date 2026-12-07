import { redirect } from "next/navigation";

/** Old route, kept so existing links still work. */
export default function PortfolioRedirect() {
  redirect("/work");
}

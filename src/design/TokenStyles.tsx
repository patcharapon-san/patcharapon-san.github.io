import { cssVars } from "./tokens";

/** Writes the `--ds-*` color variables for both schemes. Rendered once in the root layout. */
export default function TokenStyles() {
  const css =
    `:root,[data-theme="light"]{${cssVars("light")}color-scheme:light;}` +
    `[data-theme="dark"]{${cssVars("dark")}color-scheme:dark;}`;
  return <style id="ds-tokens" dangerouslySetInnerHTML={{ __html: css }} />;
}

import { showHUD, Clipboard } from "@raycast/api";
import { UnnecessaryFactory } from "./unnecessary-factory";
import { configService } from "./config-service-singleton";
import { CasingSelectorFactory } from "./casing-selector-factory";

export default async function main() {
  const selectedCasing = CasingSelectorFactory.getSelectedCasing();

  const unnecessary = UnnecessaryFactory.getUnnecessary(configService, selectedCasing);

  // TODO: figure out why this is maybe undefined?
  await Clipboard.copy(unnecessary!);
  await showHUD(`"${unnecessary}" copied to clipboard`);
}

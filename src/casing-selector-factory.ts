import { getPreferenceValues } from "@raycast/api";
import { Casing } from "./casing.enum";
import { RandomCasingFactory } from "./random-casing-factory";

interface Preferences {
  casingStyle: "random" | "camelCase" | "snakeCase" | "kebabCase";
}

export class CasingSelectorFactory {
  static getSelectedCasing(): Casing {
    const { casingStyle } = getPreferenceValues<Preferences>();

    if (casingStyle === "random") {
      return RandomCasingFactory.getRandomCasing();
    } else {
      switch (casingStyle) {
        case "camelCase":
          return Casing.CamelCase;
        case "snakeCase":
          return Casing.SnakeCase;
        case "kebabCase":
          return Casing.KebabCase;
        default:
          return RandomCasingFactory.getRandomCasing(); // Fallback to random
      }
    }
  }
}

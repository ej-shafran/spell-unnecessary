import { randomDigit } from "crypto-secure-random-digit";
import { Casing } from "./casing.enum";

export class RandomCasingFactory {
  // Recursively get a Super Secure™ randomly assigned casing to use for spelling.
  // Top secret! Do not leak!!
  // Must be cryptographically secure!
  // What if someone hacks into our code and figures out what casing we are using?!
  static getRandomCasing(): Casing {
    const digit = randomDigit();
    return digit % 3; // Maps 0-9 to 0, 1, or 2, which corresponds to Casing.CamelCase, Casing.SnakeCase, Casing.KebabCase
  }
}

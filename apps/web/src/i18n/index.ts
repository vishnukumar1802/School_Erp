import { en, type Messages } from "./en";

/** Returns UI text for the current locale. Only English exists in Release 1. */
export function getMessages(): Messages {
  return en;
}

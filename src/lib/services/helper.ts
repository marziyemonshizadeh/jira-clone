import { AUTH_ROUTES, MONGO_DUPLICATE_KEY_ERROR_CODE } from "./constants";

export type NumericInput = string | number | null | undefined;

export function getSafeContinueUrl(value: string | null | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return AUTH_ROUTES.HOME;
  }

  return value;
}

export function isMongoDuplicateKeyError(
  error: unknown,
): error is { code: number } {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === MONGO_DUPLICATE_KEY_ERROR_CODE
  );
}

//#region ---------- number input helpers
export const cleanNonIntegers = (value: NumericInput): string => {
  if (value === null || value === undefined) return "";
  return String(value).replace(/[^0-9]/g, "");
};

export const formatNumberWithCommas = (value: NumericInput): string => {
  const cleanedValue = cleanNonIntegers(value);
  if (cleanedValue === "") return "";
  return cleanedValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

export const cleanNonIntigers = cleanNonIntegers;
//#endregion

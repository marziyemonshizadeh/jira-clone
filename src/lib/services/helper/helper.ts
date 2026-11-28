export type NumericInput = string | number | null | undefined;

export function getSafeContinueUrl(value: string | null | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return "/";
  }

  return value;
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
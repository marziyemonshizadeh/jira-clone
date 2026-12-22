"use client";

import { useRef, type ChangeEvent, type ReactNode } from "react";
import { Camera, Trash2 } from "lucide-react";
import {
  Controller,
  type Control,
  type ControllerRenderProps,
  type FieldPath,
  type FieldValues,
  type UseControllerProps,
} from "react-hook-form";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import { DEFAULT_USER_AVATAR } from "@/lib/services/constants";
import { formatNumberWithCommas, NumericInput } from "@/lib/services/helper";
import {
  PROFILE_IMAGE_ALLOWED_TYPES,
  PROFILE_IMAGE_MAX_BYTES,
} from "@/lib/validations/userSchema";

// #region ---------- Types & Pure Helpers

export interface SelectOption {
  label: string;
  value: string | number;
}

export interface RenderedFieldControlProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends Omit<ControllerRenderProps<TFieldValues, TName>, "ref"> {
  id: string;
  "aria-invalid": boolean;
}

export interface FormFieldWrapperProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  control?: Control<TFieldValues>;
  name: TName;
  label?: ReactNode;
  labelChildren?: ReactNode;
  description?: ReactNode;
  controlFirst?: boolean;
  horizontal?: boolean;
  required?: boolean;
  isRowDirection?: boolean;
  haveLabel?: boolean;
  labelFieldParentClassName?: string;
  parentCustomClassName?: string;
  disabled?: boolean;
  showErrorMsg?: boolean;
  rules?: UseControllerProps<TFieldValues, TName>["rules"];
}

interface InternalFormFieldWrapperProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends FormFieldWrapperProps<TFieldValues, TName> {
  children: (
    field: RenderedFieldControlProps<TFieldValues, TName>,
  ) => ReactNode;
}

function formatNumberDisplay(
  value: unknown,
  shouldFormat?: boolean,
): string | number {
  const isEmpty = value === null || value === undefined || value === "";
  if (isEmpty) return "";
  if (shouldFormat) return formatNumberWithCommas(value as NumericInput);
  return String(value);
}

function parseNumericInput(
  rawValue: string,
  options: { allowDecimal?: boolean; onInvalidChar?: () => void },
): number | string | null {
  const { allowDecimal = false, onInvalidChar } = options;
  const withoutCommas = rawValue.replace(/,/g, "");

  if (allowDecimal) {
    if (/^\d*(\.\d*)?$/.test(withoutCommas)) {
      return withoutCommas;
    }
    onInvalidChar?.();
    return null;
  }

  if (/[^0-9]/.test(withoutCommas)) {
    onInvalidChar?.();
  }

  const cleaned = withoutCommas.replace(/[^0-9]/g, "");
  return cleaned === "" ? 0 : Number(cleaned);
}

// #endregion

// #region ---------- Molecule: FormFieldWrapper (formerly FormBase)

export function FormFieldWrapper<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  children,
  control,
  label,
  labelChildren,
  name,
  description,
  controlFirst = false,
  horizontal = false,
  required = true,
  isRowDirection = true,
  haveLabel = true,
  labelFieldParentClassName = "",
  parentCustomClassName = "",
  disabled = false,
  showErrorMsg = true,
  rules,
}: InternalFormFieldWrapperProps<TFieldValues, TName>) {
  return (
    <Controller
      control={control}
      name={name}
      disabled={disabled}
      rules={rules}
      render={({ field, fieldState }) => {
        const isInvalid = Boolean(fieldState?.invalid);

        const labelElement = haveLabel ? (
          <FieldContent className={labelFieldParentClassName}>
            <FieldLabel
              htmlFor={field.name}
              className={labelFieldParentClassName}
            >
              {label}
              {required ? (
                <span aria-hidden="true" className="text-destructive">
                  *
                </span>
              ) : null}
            </FieldLabel>
            {labelChildren}
          </FieldContent>
        ) : null;

        const renderedControl = children({
          ...field,
          id: field.name,
          "aria-invalid": isInvalid,
        });

        const errorElement =
          showErrorMsg && isInvalid ? (
            <FieldError errors={[fieldState.error?.root ?? fieldState.error]} />
          ) : null;

        const descriptionElement = description ? (
          <FieldDescription className="text-2xs text-justify">
            {description}
          </FieldDescription>
        ) : null;

        return (
          <Field
            data-invalid={isInvalid}
            orientation={horizontal ? "horizontal" : undefined}
          >
            {controlFirst ? (
              <div
                className={cn("flex items-center gap-2", parentCustomClassName)}
              >
                {renderedControl}
                <FieldContent className={labelFieldParentClassName}>
                  {haveLabel && (
                    <FieldLabel
                      htmlFor={field.name}
                      className={labelFieldParentClassName}
                    >
                      {label}
                      {required ? (
                        <span aria-hidden="true" className="text-destructive">
                          *
                        </span>
                      ) : null}
                    </FieldLabel>
                  )}
                  {labelChildren}
                  {errorElement}
                </FieldContent>
              </div>
            ) : (
              <div
                className={cn(
                  "flex gap-3",
                  isRowDirection ? "flex-col md:flex-row" : "flex-col",
                  parentCustomClassName,
                )}
              >
                {labelElement}
                <div
                  className={cn("w-full space-y-2", isRowDirection && "grow")}
                >
                  {renderedControl}
                  {errorElement}
                  {descriptionElement}
                </div>
              </div>
            )}
          </Field>
        );
      }}
    />
  );
}

// #endregion

// #region ---------- FormInput

export interface FormInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends FormFieldWrapperProps<TFieldValues, TName> {
  prefix?: ReactNode;
  suffix?: ReactNode;
  placeholder?: string;
  className?: string;
  type?: string;
  autoComplete?: string;
}

export function FormInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  prefix,
  suffix,
  placeholder,
  className,
  type,
  autoComplete,
  ...wrapperProps
}: FormInputProps<TFieldValues, TName>) {
  return (
    <FormFieldWrapper {...wrapperProps}>
      {(field) => (
        <div className="relative flex items-center">
          {prefix && (
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-sm peer-disabled:opacity-50">
              {prefix}
            </span>
          )}
          <Input
            {...field}
            type={type}
            autoComplete={autoComplete}
            placeholder={placeholder}
            className={cn(
              "h-10",
              prefix && "pl-9",
              suffix && "pr-9",
              className,
            )}
          />
          {suffix && (
            <span className="absolute inset-y-0 right-0 flex items-center pr-3">
              {suffix}
            </span>
          )}
        </div>
      )}
    </FormFieldWrapper>
  );
}

// #endregion

// #region ---------- FormTextarea

export interface FormTextareaProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends FormFieldWrapperProps<TFieldValues, TName> {
  placeholder?: string;
  className?: string;
  rows?: number;
}

export function FormTextarea<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  placeholder,
  className,
  rows,
  ...wrapperProps
}: FormTextareaProps<TFieldValues, TName>) {
  return (
    <FormFieldWrapper {...wrapperProps}>
      {(field) => (
        <Textarea
          {...field}
          rows={rows}
          placeholder={placeholder}
          className={cn(
            "field-sizing-fixed min-h-24 w-full resize-y",
            className,
          )}
        />
      )}
    </FormFieldWrapper>
  );
}

// #endregion

// #region ---------- FormNumberInput

export interface FormNumberInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends FormFieldWrapperProps<TFieldValues, TName> {
  allowDecimal?: boolean;
  formatNumber?: boolean;
  havePrefix?: boolean;
  prefixText?: ReactNode;
  placeholder?: string;
  className?: string;
  dir?: "ltr" | "rtl" | "auto";
  hiddenInput?: boolean;
  customInput?: ReactNode;
}

export function FormNumberInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  allowDecimal = false,
  formatNumber = false,
  havePrefix = false,
  prefixText = "ریال",
  placeholder = "",
  className,
  dir = "ltr",
  hiddenInput = false,
  customInput,
  ...wrapperProps
}: FormNumberInputProps<TFieldValues, TName>) {
  const notifyInvalidInput = () => {
    toast.add({
      title: "لطفا فقط عدد وارد کنید.",
      type: "error",
      timeout: 5000,
    });
  };

  return (
    <FormFieldWrapper {...wrapperProps}>
      {(field) => {
        if (hiddenInput) {
          return customInput ?? null;
        }

        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const parsed = parseNumericInput(e.target.value, {
            allowDecimal,
            onInvalidChar: notifyInvalidInput,
          });
          if (parsed !== null) {
            field.onChange(parsed);
          }
        };

        return (
          <div className="relative flex items-center">
            <Input
              {...field}
              value={formatNumberDisplay(field.value, formatNumber)}
              onChange={handleChange}
              className={cn("py-4.75!", havePrefix && "ps-14", className)}
              placeholder={placeholder}
              type="text"
              inputMode={allowDecimal ? "decimal" : "numeric"}
              dir={dir}
            />
            {havePrefix && (
              <span className="text-2sm pointer-events-none absolute top-2.5 left-3.5 font-bold text-neutral-500">
                {prefixText}
              </span>
            )}
          </div>
        );
      }}
    </FormFieldWrapper>
  );
}

// #endregion

// #region ---------- FormCheckbox

export interface FormCheckboxProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends Omit<
  FormFieldWrapperProps<TFieldValues, TName>,
  "controlFirst" | "horizontal"
> {
  className?: string;
}

export function FormCheckbox<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({ className, ...wrapperProps }: FormCheckboxProps<TFieldValues, TName>) {
  return (
    <FormFieldWrapper horizontal controlFirst {...wrapperProps}>
      {({ onChange, value, ...field }) => (
        <Checkbox
          {...field}
          className={className}
          checked={Boolean(value)}
          onCheckedChange={onChange}
        />
      )}
    </FormFieldWrapper>
  );
}

// #endregion

// #region ---------- FormSwitchInput

export interface FormSwitchInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends FormFieldWrapperProps<TFieldValues, TName> {
  children?: ReactNode;
  fieldHint?: ReactNode;
  className?: string;
  dir?: "ltr" | "rtl" | "auto";
  size?: "sm" | "default";
}

export function FormSwitchInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  children,
  fieldHint,
  className,
  dir,
  size,
  ...wrapperProps
}: FormSwitchInputProps<TFieldValues, TName>) {
  return (
    <FormFieldWrapper {...wrapperProps}>
      {({ onChange, value, ...field }) => (
        <div className="flex items-center">
          <Switch
            {...field}
            className={className}
            dir={dir}
            checked={Boolean(value)}
            onCheckedChange={onChange}
            size={size}
          />
          {children && (
            <div className="text-2sm mx-2 text-neutral-500">{children}</div>
          )}
          {fieldHint && (
            <span className="text-accent-foreground m-1 text-xs">
              {fieldHint}
            </span>
          )}
        </div>
      )}
    </FormFieldWrapper>
  );
}

// #endregion

// #region ---------- FormSelectInput

export interface FormSelectInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends FormFieldWrapperProps<TFieldValues, TName> {
  options: SelectOption[];
  placeholder?: string;
  className?: string;
}

export function FormSelectInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  options,
  placeholder = "انتخاب کنید",
  className,
  ...wrapperProps
}: FormSelectInputProps<TFieldValues, TName>) {
  return (
    <FormFieldWrapper {...wrapperProps}>
      {(field) => (
        <select
          {...field}
          id={field.name}
          className={cn(
            "bg-background text-foreground w-full rounded-lg border p-3 text-sm",
            "focus:ring-primary focus:ring-2 focus:outline-none",
            "dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100",
            className,
          )}
        >
          <option
            value=""
            className="bg-background text-foreground dark:bg-neutral-900 dark:text-neutral-100"
          >
            {placeholder}
          </option>
          {options.map((item) => (
            <option
              key={String(item.value)}
              value={item.value}
              className="bg-background text-foreground dark:bg-neutral-900 dark:text-neutral-100"
            >
              {item.label}
            </option>
          ))}
        </select>
      )}
    </FormFieldWrapper>
  );
}

// #endregion

// #region ---------- FormDateInput & FormTimeInput (Picker Adapters)

interface PickerAdapterProps {
  value?: unknown;
  onChange: (...event: unknown[]) => void;
  onBlur: () => void;
  name: string;
  id: string;
  disabled?: boolean;
  "aria-invalid": boolean;
  format?: string;
  range?: boolean;
  onlyMonthPicker?: boolean;
  onlyYearPicker?: boolean;
}

// Replace these two adapter components with your actual date/time picker imports
function CustomFormDateInput({ value, onChange, id }: PickerAdapterProps) {
  return (
    <Input
      id={id}
      type="date"
      value={typeof value === "string" ? value : ""}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

function CustomTimePicker({ value, onChange, id }: PickerAdapterProps) {
  return (
    <Input
      id={id}
      type="time"
      value={typeof value === "string" ? value : ""}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export interface FormDateInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends FormFieldWrapperProps<TFieldValues, TName> {
  format?: string;
  range?: boolean;
  onlyMonthPicker?: boolean;
  onlyYearPicker?: boolean;
  onDateChange?: (value: unknown) => void;
}

export function FormDateInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  format,
  range,
  onlyMonthPicker = false,
  onlyYearPicker = false,
  onDateChange,
  ...wrapperProps
}: FormDateInputProps<TFieldValues, TName>) {
  return (
    <FormFieldWrapper {...wrapperProps}>
      {(field) => (
        <CustomFormDateInput
          {...field}
          format={format}
          range={range}
          onlyMonthPicker={onlyMonthPicker}
          onlyYearPicker={onlyYearPicker}
          onChange={(val) => {
            field.onChange(val);
            onDateChange?.(val);
          }}
        />
      )}
    </FormFieldWrapper>
  );
}

export interface FormTimeInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends FormFieldWrapperProps<TFieldValues, TName> {
  format?: string;
  range?: boolean;
  onlyMonthPicker?: boolean;
  onTimeChange?: (value: unknown) => void;
}

export function FormTimeInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  format,
  range,
  onlyMonthPicker,
  onTimeChange,
  ...wrapperProps
}: FormTimeInputProps<TFieldValues, TName>) {
  return (
    <FormFieldWrapper {...wrapperProps}>
      {(field) => (
        <CustomTimePicker
          {...field}
          format={format}
          range={range}
          onlyMonthPicker={onlyMonthPicker}
          onChange={(val) => {
            field.onChange(val);
            onTimeChange?.(val);
          }}
        />
      )}
    </FormFieldWrapper>
  );
}

// #endregion

// #region ---------- FormImageInput

export interface FormImageInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends FormFieldWrapperProps<TFieldValues, TName> {
  fallbackText?: string;
  helperText?: string;
  className?: string;
}

export function FormImageInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  fallbackText = "U",
  helperText = "فرمت‌های مجاز: PNG، JPEG، WEBP (حداکثر ۵۰۰ کیلوبایت)",
  className,
  ...wrapperProps
}: FormImageInputProps<TFieldValues, TName>) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <FormFieldWrapper {...wrapperProps}>
      {(field) => {
        const currentSrc =
          typeof field.value === "string" && field.value.trim().length > 0
            ? field.value
            : DEFAULT_USER_AVATAR;
        const hasCustomImage = Boolean(
          typeof field.value === "string" && field.value.trim().length > 0,
        );

        const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (!file) return;

          if (
            !PROFILE_IMAGE_ALLOWED_TYPES.includes(
              file.type as (typeof PROFILE_IMAGE_ALLOWED_TYPES)[number],
            )
          ) {
            toast.add({
              title:
                "فرمت تصویر مجاز نیست. لطفاً PNG، JPEG یا WEBP انتخاب کنید.",
              type: "error",
              timeout: 5000,
            });
            return;
          }

          if (file.size > PROFILE_IMAGE_MAX_BYTES) {
            toast.add({
              title: "حجم تصویر نباید بیشتر از ۵۰۰ کیلوبایت باشد.",
              type: "error",
              timeout: 5000,
            });
            return;
          }

          const reader = new FileReader();
          reader.onload = () => {
            if (typeof reader.result === "string") {
              field.onChange(reader.result);
              field.onBlur();
            }
          };
          reader.readAsDataURL(file);
        };

        return (
          <div className={cn("flex flex-wrap items-center gap-4", className)}>
            <Avatar className="border-border size-16 border">
              <AvatarImage src={currentSrc} alt="تصویر پروفایل" />
              <AvatarFallback>{fallbackText}</AvatarFallback>
            </Avatar>

            <input
              ref={fileInputRef}
              id={field.id}
              type="file"
              accept={PROFILE_IMAGE_ALLOWED_TYPES.join(",")}
              disabled={wrapperProps.disabled}
              onChange={handleFileChange}
              className="hidden"
            />

            <div className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={wrapperProps.disabled}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera className="size-4" />
                  {hasCustomImage ? "تغییر تصویر" : "انتخاب تصویر"}
                </Button>

                {hasCustomImage && !wrapperProps.disabled && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:text-destructive"
                    onClick={() => {
                      field.onChange(null);
                      field.onBlur();
                    }}
                  >
                    <Trash2 className="size-4" />
                    حذف تصویر
                  </Button>
                )}
              </div>
              {helperText && (
                <p className="text-muted-foreground text-xs">{helperText}</p>
              )}
            </div>
          </div>
        );
      }}
    </FormFieldWrapper>
  );
}

// #endregion

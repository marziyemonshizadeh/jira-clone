"use client";

import { useMemo, useState } from "react";
import type { FieldPath, FieldValues } from "react-hook-form";
import {
  FormFieldWrapper,
  type FormFieldWrapperProps,
  type SelectOption,
} from "../CustomInput";
import CreatableSelectField, {
  type SelectFieldProps,
} from "./CreatableOptionSelector";
import SelectField from "../SelectField";

export interface CustomSelectorProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>
  extends
    Omit<FormFieldWrapperProps<TFieldValues, TName>, "name">,
    Partial<Omit<SelectFieldProps<TFieldValues, TName>, "name" | "control">> {
  name?: TName;
  options?: SelectOption[];
  isMulti?: boolean;
  isCreatable?: boolean;
  onCreateOption?: (newOption: SelectOption) => void;
}

export function CustomSelector<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name = "title" as TName,
  label = "عنوان",
  isMulti = false,
  isCreatable = false,
  onCreateOption,
  options,
  placeholder,
  disabled = false,
  isClearable = true,
  isSearchable = true,
  className = "w-full",
  ...wrapperProps
}: CustomSelectorProps<TFieldValues, TName>) {
  const [createdOptions, setCreatedOptions] = useState<SelectOption[]>([]);

  const titleOptions = useMemo<SelectOption[]>(() => {
    const base = options ?? [];
    const seen = new Set(base.map((opt) => opt.label.toLowerCase()));
    const extra = createdOptions.filter(
      (opt) => !seen.has(opt.label.toLowerCase()),
    );
    return [...base, ...extra];
  }, [options, createdOptions]);

  const handleCreateOption = (
    inputValue: string,
    callback?: (option: SelectOption) => void,
  ) => {
    const trimmed = inputValue.trim();
    if (!trimmed) {
      return;
    }

    const existing = titleOptions.find(
      (option) => option.label.toLowerCase() === trimmed.toLowerCase(),
    );

    if (existing) {
      callback?.(existing);
      return;
    }

    const newOption: SelectOption = {
      value: trimmed,
      label: trimmed,
    };

    setCreatedOptions((prev) => [...prev, newOption]);
    callback?.(newOption);
    onCreateOption?.(newOption);
  };

  return (
    <FormFieldWrapper<TFieldValues, TName>
      name={name}
      label={label}
      disabled={disabled}
      {...wrapperProps}
    >
      {() => {
        const resolvedPlaceholder =
          placeholder ??
          (isCreatable
            ? "تایپ کرده و Enter را بزنید..."
            : "یک مورد را انتخاب کنید");

        if (isCreatable) {
          return (
            <CreatableSelectField
              control={wrapperProps.control as SelectFieldProps["control"]}
              name={name}
              options={titleOptions}
              isMulti={isMulti}
              isDisabled={disabled}
              isClearable={isClearable}
              isSearchable={isSearchable}
              placeholder={resolvedPlaceholder}
              className={className}
              onCreateOption={handleCreateOption}
            />
          );
        }

        return (
          <SelectField
            control={wrapperProps.control}
            name={name}
            options={titleOptions}
            isMulti={isMulti}
            disabled={disabled}
            isClearable={isClearable}
            isSearchable={isSearchable}
            placeholder={resolvedPlaceholder}
            className={className}
          />
        );
      }}
    </FormFieldWrapper>
  );
}

"use client";

import { useMemo } from "react";
import type { FieldPath, FieldValues } from "react-hook-form";
import { PRIORITY_DATA } from "@/lib/services/constants";
import {
  FormFieldWrapper,
  type FormFieldWrapperProps,
  type SelectOption,
} from "../CustomInput";
import type { SelectFieldProps } from "./CreatableOptionSelector";
import SelectField from "../SelectField";

type ProblemCategorySelectorProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = Partial<
  FormFieldWrapperProps<TFieldValues, TName> &
    SelectFieldProps<TFieldValues, TName>
>;

export function ProblemCategorySelector<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name = "problemCategory" as TName,
  label = "حوزه",
  isMulti = false,
  options,
  disabled = false,
  isSearchable = true,
  ...props
}: ProblemCategorySelectorProps<TFieldValues, TName>) {
  const categoryOptions = useMemo<SelectOption[]>(() => {
    if (options) return options;
    return PRIORITY_DATA.map((exp) => ({
      value: exp.value || 1,
      label: exp.label,
    }));
  }, [options]);

  return (
    <FormFieldWrapper<TFieldValues, TName>
      name={name}
      label={label}
      disabled={disabled}
      {...props}
    >
      {() => (
        <SelectField
          control={props.control}
          name={name}
          options={categoryOptions}
          isMulti={isMulti}
          disabled={disabled}
          isSearchable={isSearchable}
          placeholder="یک مورد را انتخاب کنید"
          className="w-full"
        />
      )}
    </FormFieldWrapper>
  );
}

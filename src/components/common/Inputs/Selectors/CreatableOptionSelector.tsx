"use client";

import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import {
  components,
  type ActionMeta,
  type NoticeProps,
  type OnChangeValue,
  type StylesConfig,
} from "react-select";
import CreatableSelect from "react-select/creatable";
import type { SelectOption } from "../CustomInput";

export type { SelectOption };

export interface SelectFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  control?: Control<TFieldValues>;
  name: TName;
  options?: SelectOption[];
  isMulti?: boolean;
  isFormField?: boolean;
  placeholder?: string;
  isSearchable?: boolean;
  isClearable?: boolean;
  disabled?: boolean;
  isDisabled?: boolean;
  className?: string;
}

export type CreateSelectOption = (
  input: string,
  selectOption?: (option: SelectOption) => void,
) => void;

type CreatableSelectFieldProps = SelectFieldProps & {
  onCreateOption?: CreateSelectOption;
};

const getCustomStyles = (
  hasError: boolean,
  isDisabled: boolean,
): StylesConfig<SelectOption, boolean> => ({
  control: (provided, state) => ({
    ...provided,
    minHeight: "40px",
    width: "100%",
    backgroundColor: isDisabled
      ? "color-mix(in oklab, var(--input) 50%, transparent)"
      : "transparent",
    borderColor: hasError
      ? "var(--destructive)"
      : state.isFocused
        ? "var(--ring)"
        : "var(--input)",
    borderWidth: "1px",
    borderStyle: "solid",
    borderRadius: "var(--radius-lg)",
    fontSize: "0.875rem",
    lineHeight: "1.25rem",
    padding: 0,
    boxShadow: hasError
      ? "0 0 0 3px color-mix(in oklab, var(--destructive) 20%, transparent)"
      : state.isFocused
        ? "0 0 0 3px color-mix(in oklab, var(--ring) 50%, transparent)"
        : "none",
    opacity: isDisabled ? 0.5 : 1,
    cursor: isDisabled ? "not-allowed" : "default",
    transition: "color 150ms, box-shadow 150ms, border-color 150ms",
    "&:hover": {
      borderColor: hasError
        ? "var(--destructive)"
        : state.isFocused
          ? "var(--ring)"
          : "var(--input)",
    },
  }),
  valueContainer: (provided) => ({
    ...provided,
    padding: "0.25rem 0.625rem",
    gap: "0.25rem",
  }),
  placeholder: (base) => ({
    ...base,
    fontSize: "0.875rem",
    lineHeight: "1.25rem",
    color: "var(--muted-foreground)",
    margin: 0,
  }),
  menu: (provided) => ({
    ...provided,
    backgroundColor: "var(--popover)",
    color: "var(--popover-foreground)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-lg)",
    boxShadow:
      "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    overflow: "hidden",
    zIndex: 9999,
  }),
  menuPortal: (provided) => ({
    ...provided,
    zIndex: 9999,
    pointerEvents: "auto",
  }),
  option: (provided, state) => ({
    ...provided,
    fontSize: "0.875rem",
    lineHeight: "1.25rem",
    padding: "0.5rem 0.625rem",
    cursor: "pointer",
    backgroundColor: state.isSelected
      ? "var(--primary)"
      : state.isFocused
        ? "var(--accent)"
        : "transparent",
    color: state.isSelected
      ? "var(--primary-foreground)"
      : state.isFocused
        ? "var(--accent-foreground)"
        : "var(--popover-foreground)",
    "&:active": {
      backgroundColor: "var(--accent)",
    },
  }),
  singleValue: (provided) => ({
    ...provided,
    backgroundColor: "transparent",
    color: "var(--foreground)",
    margin: 0,
  }),
  multiValue: (provided) => ({
    ...provided,
    backgroundColor: "var(--secondary)",
    color: "var(--secondary-foreground)",
    borderRadius: "var(--radius-sm)",
  }),
  multiValueLabel: (provided) => ({
    ...provided,
    color: "var(--secondary-foreground)",
  }),
  multiValueRemove: (provided) => ({
    ...provided,
    color: "var(--muted-foreground)",
    ":hover": {
      backgroundColor: "transparent",
      color: "var(--destructive)",
    },
  }),
  input: (provided) => ({
    ...provided,
    color: "var(--foreground)",
    margin: 0,
    padding: 0,
  }),
  indicatorSeparator: () => ({
    display: "none",
  }),
  dropdownIndicator: (provided) => ({
    ...provided,
    color: "var(--muted-foreground)",
    padding: "0 0.5rem",
    "&:hover": {
      color: "var(--foreground)",
    },
  }),
  clearIndicator: (provided) => ({
    ...provided,
    color: "var(--muted-foreground)",
    padding: "0 0.25rem",
    "&:hover": {
      color: "var(--foreground)",
    },
  }),
});

const NoOptionsMessage = (props: NoticeProps<SelectOption, boolean>) => {
  const { selectProps } = props;
  const isCreatable =
    ("onCreateOption" in selectProps && Boolean(selectProps.onCreateOption)) ||
    ("creatable" in selectProps && Boolean(selectProps.creatable));

  return (
    <components.NoOptionsMessage {...props}>
      {isCreatable ? (
        <span className="text-2sm">
          لطفا مقدار موردنظر را تایپ کرده و ENTER را بزنید
        </span>
      ) : (
        <span className="text-2sm">متاسفانه هیچ داده‌ای یافت نشد !</span>
      )}
    </components.NoOptionsMessage>
  );
};

function CreatableSelectField({
  control,
  name,
  options,
  isMulti = true,
  placeholder,
  isSearchable = true,
  onCreateOption,
  ...restProps
}: CreatableSelectFieldProps) {
  const isCreatable = !!onCreateOption;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const hasError = !!fieldState.error;

        const getValue = () => {
          const rhfValue: unknown = field.value;

          if (isMulti) {
            const valueArray = Array.isArray(rhfValue) ? rhfValue : [];
            return (
              options?.filter((option) => valueArray.includes(option.value)) ||
              []
            );
          } else {
            return options?.find((option) => option.value === rhfValue) || null;
          }
        };

        const handleChange = (
          selectedOption: OnChangeValue<SelectOption, boolean>,
          actionMeta: ActionMeta<SelectOption>,
        ) => {
          if (isMulti) {
            const value = Array.isArray(selectedOption)
              ? selectedOption.map((item: SelectOption) => item.value)
              : [];
            field.onChange(value);
          } else {
            const value =
              selectedOption && "value" in selectedOption
                ? selectedOption.value
                : null;
            field.onChange(value);
          }

          if (
            actionMeta.action === "create-option" &&
            actionMeta.option &&
            typeof actionMeta.option.value === "string"
          ) {
            onCreateOption?.(actionMeta.option.value);
          }
        };

        const selectCreatedOption = (newOption: SelectOption) => {
          if (isMulti) {
            const currentValue: unknown = field.value;
            const values = Array.isArray(currentValue) ? currentValue : [];
            field.onChange([...values, newOption.value]);
          } else {
            field.onChange(newOption.value);
          }
        };

        const handleCreateOption = (inputValue: string) => {
          if (onCreateOption) {
            onCreateOption(inputValue, selectCreatedOption);
          } else {
            selectCreatedOption({ value: inputValue, label: inputValue });
          }
        };

        const isDisabled = Boolean(restProps.isDisabled || restProps.disabled);

        return (
          <CreatableSelect<SelectOption, boolean>
            {...restProps}
            name={field.name}
            value={getValue()}
            onChange={handleChange}
            onBlur={field.onBlur}
            options={options}
            onCreateOption={handleCreateOption}
            closeMenuOnSelect={isMulti ? false : true}
            isMulti={isMulti}
            isSearchable={isSearchable}
            isDisabled={isDisabled}
            isRtl
            menuPortalTarget={
              typeof document !== "undefined" ? document.body : null
            }
            menuPosition="fixed"
            menuPlacement="auto"
            placeholder={placeholder || "تایپ کرده و Enter را بزنید..."}
            isClearable={true}
            formatCreateLabel={(inputValue) =>
              `➕ ایجاد "${inputValue}" بعنوان آیتم‌ها`
            }
            className={`w-full ${restProps.className ?? ""}`}
            classNamePrefix="react-select"
            components={{ NoOptionsMessage }}
            styles={getCustomStyles(hasError, isDisabled)}
            {...{ creatable: isCreatable }}
          />
        );
      }}
    />
  );
}

export default CreatableSelectField;

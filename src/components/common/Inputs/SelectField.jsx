/* eslint-disable no-unused-vars */
import { Controller } from "react-hook-form";
import Select, { components } from "react-select";

//#region ---------- customization style
const getCustomStyles = (hasError, isDisabled) => ({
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
    fontWeight: 400,
    color: "var(--muted-foreground)",
    margin: 0,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "calc(100% - 20px)",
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
  // for fix options do not display well on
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
});
// #endregion

//#region ---------- menu portal
// منوی آپشن‌ها به body پورتال می‌شود تا داخل کانتینرهای overflow-y-auto
// (مثل DialogBody) بریده نشود و پشت مودال نرود.
const menuPortalProps = {
  menuPortalTarget: typeof document !== "undefined" ? document.body : null,
  menuPosition: "fixed",
  menuPlacement: "auto",
};
// #endregion

//#region ---------- custom dropdown indicator
const DropdownIndicator = (props) => (
  <components.DropdownIndicator {...props}>
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-muted-foreground transition-transform duration-200 ease-out ${
        props.selectProps.menuIsOpen ? "rotate-180" : "rotate-0"
      }`}
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </components.DropdownIndicator>
);
// #endregion

//#region ---------- empty options message
const NoOptionsMessage = (props) => (
  <components.NoOptionsMessage {...props}>
    <span className="text-2sm">متاسفانه هیچ داده‌ای یافت نشد !</span>
  </components.NoOptionsMessage>
);
// #endregion

//#region ---------- SelectField - main
function SelectField({
  control,
  name,
  options,
  isMulti,
  isFormField = true,
  placeholder,
  isSearchable,
  isClearable = true,
  disabled = false,
  ...restProps
}) {
  return isFormField ? (
    <Controller
      name={name}
      control={control}
      disabled={disabled}
      render={({ field, fieldState }) => {
        const hasError = !!fieldState.error;
        const isSameValue = (optionValue, value) =>
          optionValue === value || String(optionValue) === String(value);

        const getValue = () => {
          const rhfValue = field.value;

          if (isMulti) {
            const valueArray = Array.isArray(rhfValue) ? rhfValue : [];
            return (
              options?.filter((option) =>
                valueArray.some((item) => isSameValue(option.value, item)),
              ) || []
            );
          } else {
            if (rhfValue === null || rhfValue === undefined) return null;

            return (
              options?.find((option) => isSameValue(option.value, rhfValue)) ||
              null
            );
          }
        };

        const handleChange = (selectedOption) => {
          if (disabled) return;

          if (isMulti) {
            const value = selectedOption
              ? selectedOption.map((item) => item.value)
              : [];
            field.onChange(value);
          } else {
            const value = selectedOption ? selectedOption.value : null;
            field.onChange(value);
          }
        };

        return (
          <Select
            {...menuPortalProps}
            {...restProps}
            name={field.name}
            value={getValue()}
            onChange={handleChange}
            onBlur={field.onBlur}
            options={options}
            closeMenuOnSelect={isMulti ? false : true}
            isMulti={isMulti}
            isSearchable={isSearchable ?? true}
            placeholder={placeholder || "یک مورد را انتخاب کنید"}
            isClearable={isClearable && !disabled}
            isDisabled={disabled}
            className={`react-select-styled w-100 ${restProps.className}`}
            classNamePrefix="react-select"
            components={{ NoOptionsMessage, DropdownIndicator }}
            styles={getCustomStyles(hasError, disabled)}
          />
        );
      }}
    />
  ) : (
    <Select
      {...menuPortalProps}
      {...restProps}
      options={options}
      placeholder={placeholder || ""}
      isClearable={false}
      isDisabled={disabled}
      className={`react-select-styled w-100 ${restProps.className}`}
      classNamePrefix="react-select"
      styles={getCustomStyles(false, disabled)}
      isSearchable={false}
      components={{ DropdownIndicator }}
    />
  );
}
// #endregion
export default SelectField;

/* eslint-disable no-unused-vars */
import { Controller } from "react-hook-form";
import Select, { components } from "react-select";

//#region ---------- customization style
const getCustomStyles = (hasError, isDisabled) => ({
  control: (provided, state) => ({
    ...provided,
    backgroundColor: isDisabled ? "var(--muted)" : "var(--input)",
    borderColor: hasError ? "red !important" : "var(--border)",
    borderWidth: "1px",
    fontSize: "14px",
    minHeight: "40px",
    padding: "2px",
    boxShadow: "none",
    borderRadius: "6px",
    cursor: isDisabled ? "not-allowed" : "default",
    opacity: isDisabled ? 0.6 : 1,
    "&:hover": {
      borderColor: isDisabled
        ? "var(--border)"
        : hasError
          ? "red !important"
          : "var(--border)",
    },
  }),

  placeholder: (base) => ({
    ...base,
    fontSize: "13px",
    fontWeight: 400,
    color: "color-mix(in oklab, var(--muted-foreground) 80%, transparent)",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "calc(100% - 20px)",
  }),

  menu: (provided) => ({
    ...provided,
    backgroundColor: "var(--background) !important",
    zIndex: 200,
  }),
  // for fix options do not display well on
  menuPortal: (provided) => ({
    ...provided,
    zIndex: 9999,
    pointerEvents: "auto",
  }),
  option: (provided, state) => ({
    ...provided,
    fontSize: "14px",
    width: "100%",
    border: ".5px solid var(--input)",
    backgroundColor: state.isSelected
      ? "var(--primary)"
      : state.isFocused
        ? "var(--accent)"
        : "var(--background) !important",
    // backgroundColor: "var(--input) !important",
    // color: state.isFocused ? "var(--bs-light)" : "var(--bs-body-color)",
    color: state.isSelected ? "white" : "var(--foreground) !important",
    "&:active": {
      backgroundColor: "var(--bs-primary-dark)",
    },
  }),
  singleValue: (provided) => ({
    ...provided,
    backgroundColor: "var(--bs-primary-dark)",
    color: "var(--bs-body-color)",
  }),
  multiValue: (provided) => ({
    ...provided,
    backgroundColor: "var(--bs-gray-200)",
    color: "var(--bs-body-color)",
    border: "1px solid var(--color-gray-200)",
  }),
  multiValueLabel: (provided) => ({
    ...provided,
    color: "var(--bs-body-color)",
  }),
  multiValueRemove: (provided) => ({
    ...provided,
    color: "var(--bs-body-color)",
    ":hover": {
      backgroundColor: "transparent",
      color: "red",
    },
  }),
  input: (provided) => ({
    ...provided,
    color: "var(--bs-body-color)",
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
  return (
    isFormField ? (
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
                options?.find((option) =>
                  isSameValue(option.value, rhfValue),
                ) || null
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
    )
  );
}
// #endregion
export default SelectField;

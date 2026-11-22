/* eslint-disable camelcase */
import { useEffect, useState } from "react";
import DateObject from "react-date-object";
import gregorian from "react-date-object/calendars/gregorian";
import persian from "react-date-object/calendars/persian";
import gregorian_en from "react-date-object/locales/gregorian_en";
import persian_fa from "react-date-object/locales/persian_fa";
import { useController } from "react-hook-form";
import DatePicker from "react-multi-date-picker";
import Footer from "react-multi-date-picker/plugins/range_picker_footer";

import { cn } from "@tailwindUtility";

import "@/components/@base/Form/Inputs/CustomFormDateInput.css";

//#region ---------- calendar type switch (date picker plugin)
// react-multi-date-picker only mounts plugins whose element type is a component,
// so this header lives as its own component and is handed to `plugins`.
// `.rmdp-wrapper` forces direction:ltr and a hardcoded white background in both
// themes, hence the explicit dir="rtl" and the neutral colors over theme tokens.
// No border here: the library already draws a single `.rmdp-border-top` line right
// below this plugin (see CustomFormDateInput.css), so adding one here would double it up.
const CalendarTypeSwitch = ({ isMiladi, onToggle }) => (
  <div dir="rtl" className="w-full px-3 py-2">
    <div className="relative flex w-full items-center gap-1 rounded-full bg-neutral-100 p-2">
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-y-0.75 right-0.75 w-[calc(50%-0.125rem)] rounded-full bg-neutral-50 shadow-sm transition-transform duration-300 ease-in-out",
          isMiladi && "translate-x-[calc(-100%-0.25rem)]",
        )}
      />
      <button
        type="button"
        onClick={() => onToggle(false)}
        className={cn(
          "relative z-10 flex-1 rounded-full py-1 text-[12px] w-[calc(50%-0.125rem)]! font-medium transition-colors duration-300 cursor-pointer",
          isMiladi
            ? "text-neutral-500 hover:text-neutral-700"
            : "text-neutral-500 font-bold",
        )}
      >
        شمسی
      </button>
      <button
        type="button"
        onClick={() => onToggle(true)}
        className={cn(
          "relative z-10 flex-1 rounded-full py-1 text-[12px] font-medium transition-colors duration-300 cursor-pointer",
          isMiladi
            ? "text-neutral-500 hover:text-neutral-700 font-bold"
            : "text-neutral-500",
        )}
      >
        میلادی
      </button>
    </div>
  </div>
);
//#endregion

const CustomFormDateInput = ({
  name,
  control,
  rules,
  onlyMonthPicker,
  onlyYearPicker,
  format,
  range,
  placeholder = "",
  havePlaceholder = true,
  minDate,
  maxDate,
  showCalendarSwitch = false,
  calendarPosition = "start",
  onDateChange: onExternalChange,
  disabled = false,
  props,
}) => {
  //#region ---------- hook
  const {
    field: { onChange: rhfOnChange, value, ...restField },
    fieldState: { error },
  } = useController({
    name,
    control,
    rules,
    disabled,
    defaultValue: range ? [] : null,
  });
  const [currentDate, setCurrentDate] = useState(value);
  const [isMiladi, setIsMiladi] = useState(false);
  const activeCalendar = isMiladi ? gregorian : persian;
  const activeLocale = isMiladi ? gregorian_en : persian_fa;
  const datePickerPlaceholder = havePlaceholder
    ? placeholder
      ? placeholder
      : `${
          range
            ? "لطفا بازه‌زمانی مورد نظر را انتخاب کنید."
            : "لطفا تاریخ مورد نظر را انتخاب کنید."
        }`
    : "";
  const isError = !!error;
  const unifiedInputClasses = `
    w-full h-10 p-3 text-right text-sm cursor-pointer caret-transparent
    border-[1px] bg-input border-[1px] transition-colors duration-200 ease-in-out
    rounded-md placeholder:text-muted-foreground/80 placeholder:text-[13px] placeholder:font-normal outline-none ring-0
    disabled:cursor-not-allowed disabled:opacity-60
    ${isError ? "border-red-500" : "border-border"}
  `;

  // Normalize an incoming minDate/maxDate prop (string | Date | DateObject | undefined)
  // into something react-multi-date-picker can consume safely.
  const normalizeBoundDate = (bound) => {
    if (!bound) return undefined;
    if (bound instanceof DateObject) return bound;
    if (bound instanceof Date) return new DateObject(bound);
    const parsed = new Date(bound);
    return isNaN(parsed.getTime()) ? undefined : new DateObject(parsed);
  };

  const normalizedMinDate = normalizeBoundDate(minDate);
  const normalizedMaxDate = normalizeBoundDate(maxDate);

  useEffect(() => {
    if (range) {
      let arr = [];
      if (value && value.length > 0) {
        value.forEach((item) => {
          if (item !== "" && item !== null && item !== undefined) {
            let dateStr;
            if (typeof item === "string") {
              dateStr = item.replace("T", " ");
            } else if (item instanceof Date) {
              dateStr = item;
            } else {
              // اگر عدد یا هر نوع دیگر بود
              dateStr = String(item);
            }
            const nowDate = new Date(dateStr);
            // اگر تاریخ نامعتبر بود، نادیده بگیر
            if (!isNaN(nowDate.getTime())) {
              arr.push(nowDate);
            }
          }
        });
      } else if (value === null || value === undefined) {
        arr = [];
      }
      setCurrentDate(arr);
      if (!value) rhfOnChange(arr);
    } else {
      let nowDate = null;
      if (!!value && value !== "" && value !== null && value !== undefined) {
        let dateStr;
        if (typeof value === "string") {
          dateStr = value.replace("T", " ");
        } else if (value instanceof Date) {
          dateStr = value;
        } else {
          dateStr = String(value);
        }
        nowDate = new Date(dateStr);
        if (isNaN(nowDate.getTime())) {
          nowDate = null;
        }
      }
      setCurrentDate(nowDate);
      if (!value) rhfOnChange("");
    }
  }, [value, range, rhfOnChange]);
  //#endregion

  //#region ---------- handler
  const handleDateChange = (date) => {
    setCurrentDate(date);

    let finalValue;

    if (range) {
      const arr = [];
      date.forEach((item, i) => {
        if (item) {
          const dateObj = new DateObject(item.toDate());

          if (onlyMonthPicker && i === 1) {
            const pdate = dateObj
              .convert(activeCalendar, activeLocale)
              .toLastOfMonth();
            const convertedDate = pdate.convert(gregorian, gregorian_en);
            arr.push(convertedDate.format("YYYY-MM-DDTHH:MM"));
          } else {
            arr.push(dateObj.format("YYYY-MM-DDTHH:MM"));
          }
        } else {
          arr.push("");
        }
      });
      finalValue = arr;
    } else {
      if (date) {
        // فقط مقدار ذخیره‌سازی، بدون تبدیل اضافی
        finalValue = new DateObject(date.toDate()).format("YYYY-MM-DDTHH:MM");
      } else {
        finalValue = "";
      }
    }

    rhfOnChange(finalValue);

    if (onExternalChange) {
      onExternalChange(finalValue);
    }
  };
  //#endregion

  //#region ---------- JSX
  const getDisplayFormat = () => {
    if (onlyYearPicker) return "YYYY";
    if (onlyMonthPicker) return "YYYY/MM";
    return format;
  };

  const getViewMode = () => {
    if (onlyYearPicker) return "year";
    if (onlyMonthPicker) return "month";
    return undefined;
  };

  // react-multi-date-picker's `calendarPosition` is a physical left/right string, but the
  // app is RTL, so "start"/"end" here map to the reading direction instead: "start" opens
  // flush against the input's right edge (its default), "end" against the left edge.
  const rmdpCalendarPosition =
    calendarPosition === "end" ? "bottom-left" : "bottom-right";

  const calendarSwitchPlugin = showCalendarSwitch
    ? [
        <CalendarTypeSwitch
          key="calendarTypeSwitch"
          position="top"
          isMiladi={isMiladi}
          onToggle={setIsMiladi}
        />,
      ]
    : [];

  return (
    <div className="relative">
      {range ? (
        <DatePicker
          inputClass={`${unifiedInputClasses} z-3`}
          containerClassName="w-full"
          onlyMonthPicker={onlyMonthPicker}
          onlyYearPicker={onlyYearPicker}
          minDate={normalizedMinDate}
          maxDate={normalizedMaxDate}
          format={getDisplayFormat()}
          placeholder={datePickerPlaceholder}
          // تاریخ فقط با انتخاب از تقویم ثبت می‌شود و قابل تایپ نیست.
          // نکته: از `readOnly` استفاده نشود؛ باز شدن تقویم را هم مسدود می‌کند.
          editable={false}
          plugins={[
            ...calendarSwitchPlugin,
            <Footer
              key="rangeFooter"
              position="right"
              format={getDisplayFormat()}
              names={{
                selectedDates: "تاریخ انتخاب شده :",
                from: "از تاریخ:",
                to: "تا پایان:",
                selectDate: "select",
                close: "Close",
                separator: ",",
              }}
            />,
          ]}
          dateSeparator=" تا پایان "
          value={currentDate}
          onChange={handleDateChange}
          calendar={activeCalendar}
          range={range}
          rangeHover={range}
          locale={activeLocale}
          view={getViewMode()}
          calendarPosition={rmdpCalendarPosition}
          disabled={disabled}
          {...restField}
          {...props}
          portal
          shadow={false}
          zIndex={999999}
        />
      ) : (
        <DatePicker
          inputClass={`${unifiedInputClasses} z-3`}
          containerClassName="w-full"
          placeholder={datePickerPlaceholder}
          onlyMonthPicker={onlyMonthPicker}
          onlyYearPicker={onlyYearPicker}
          minDate={normalizedMinDate}
          maxDate={normalizedMaxDate}
          format={getDisplayFormat()}
          dateSeparator=" تا پایان "
          editable={false}
          plugins={calendarSwitchPlugin}
          value={currentDate}
          onChange={handleDateChange}
          calendar={activeCalendar}
          range={range}
          rangeHover={range}
          locale={activeLocale}
          view={getViewMode()}
          calendarPosition={rmdpCalendarPosition}
          disabled={disabled}
          {...restField}
          {...props}
          portal
          shadow={false}
          zIndex={999999}
        />
      )}
      {/* <CalendarDays className="absolute top-0 m-2 stroke-1 text-gray-500" /> */}
    </div>
  );
  //#endregion
};

export default CustomFormDateInput;

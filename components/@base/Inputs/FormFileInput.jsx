import { FileText, Upload, X } from "lucide-react";
import { Fragment } from "react";

import ThreeDotsSpinner from "@threeDotsSpinner";
import { FormBase } from "@customInput";
import { UniversalFileInput } from "@/components/@base/Form/Inputs/UniversalFileInput";
import FileDownload from "@fileDownload";

export const FormFileInput = ({
  acceptType = [".png", ".jpeg", ".jpg", ".pdf"],
  multiple = false,
  displayFileList = false,
  isLoading = false,
  fileId,
  //#region ---------- JSX
  ...props
}) => (
  <FormBase {...props}>
    {({ onChange, value, "aria-invalid": isInvalid }) => (
      <div className="group w-full space-y-3">
        <UniversalFileInput
          value={value}
          onChange={onChange}
          multiple={multiple}
          acceptType={acceptType}
        >
          {({
            onFileUpload,
            onRemoveItem,
            dragProps,
            isDragging,
            fileList,
          }) => (
            <div className="flex flex-col gap-2 bg-neutral-50/10 my-1">
              <div
                {...dragProps}
                onClick={onFileUpload}
                aria-invalid={isInvalid}
                className={`
                    relative flex min-h-32.5 flex-col items-center justify-center border border-dashed rounded-md cursor-pointer transition-all py-3
                    ${isDragging ? "border-blue-500 bg-blue-50" : "border-muted-foreground/30 bg-transparent"}
                    ${isLoading ? "opacity-70 pointer-events-none" : "hover:border-blue-400"}
                    aria-invalid:border-destructive aria-invalid:hover:border-destructive aria-invalid:bg-destructive/5
                    `}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2 font-bold text-sm text-[#1068f6]">
                    <span>در حال ارسال فایل</span>
                    <ThreeDotsSpinner size={20} color="#3b82f6" />
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2 px-4">
                    <div
                      className={
                        "flex size-10 items-center justify-center rounded-full bg-muted dark:bg-neutral-700 group-hover:bg-neutral-200/60 dark:group-hover:bg-neutral-700/60 transition-colors"
                      }
                    >
                      <Upload
                        className={`size-5 group-hover:text-blue-500 ${isDragging ? "text-blue-600" : "text-muted-foreground"}`}
                      />
                    </div>
                    <div className="flex items-center gap-0.5 font-bold text-sm">
                      <p>
                        <span className=" text-blue-600">
                          با کشیدن و انداختن یا کلیک کردن{" "}
                        </span>
                        فایل مورد نظر را انتخاب کنید.
                      </p>
                    </div>
                    <div className="text-neutral-500 text-2sm">
                      فرمت های قابل قبول{" "}
                      {acceptType?.map((item, index) => (
                        <Fragment key={index}>{item} </Fragment>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {(multiple || displayFileList) && fileList?.length > 0 && (
                <div className="flex flex-col gap-1">
                  {fileList.map((f, i) => (
                    <div
                      key={i}
                      className="text-xs text-gray-500 flex justify-between items-center gap-2 bg-gray-50 p-2 rounded border-dashed border-gray-300 border"
                    >
                      <div className="flex gap-1">
                        <FileText size={14} />
                        {f.file?.name || "فایل انتخاب شده"}
                        {fileId && <> ( فایل جدید ) </>}
                      </div>
                      <X
                        className="size-3 cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemoveItem(i);
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </UniversalFileInput>
        {fileId && (
          <FileDownload
            id={fileId}
            className="w-full h-auto min-h-8.5 justify-start mx-0 gap-2 bg-neutral-100/50 border-dashed border-blue-300 border rounded-md py-2 whitespace-normal text-start"
          >
            <span className="text-2xs text-gray-700">
              فایل ضمیمه آپلود شده اخیر، موجود در سرور
            </span>
          </FileDownload>
        )}
      </div>
    )}
  </FormBase>
);
//#endregion

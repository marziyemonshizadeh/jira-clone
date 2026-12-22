"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Lock, RotateCcw, Save, SquarePen, X } from "lucide-react";

import EditableTableRow from "@/components/common/EditableTableRow";
import {
  FormImageInput,
  FormInput,
  type SelectOption,
} from "@/components/common/Inputs/CustomInput";
import { CustomSelector } from "@/components/common/Inputs/Selectors";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Table, TableBody } from "@/components/ui/table";
import { toast } from "@/components/ui/toast";
import { updateProfileAction } from "@/lib/actions/userAction";
import type { UserProfileDto } from "@/lib/data/userDal";
import {
  DEFAULT_CUSTOM_JOB_TITLES,
  DEFAULT_USER_AVATAR,
} from "@/lib/services/constants";
import {
  updateProfileSchema,
  type UpdateProfileInput,
} from "@/lib/validations/userSchema";

interface ProfileFormProps {
  profile: UserProfileDto;
}

const PROVIDER_LABELS: Record<UserProfileDto["provider"], string> = {
  credentials: "ایمیل و رمز عبور",
  google: "Google",
  github: "GitHub",
  gitlab: "GitLab",
};

function buildDefaultValues(profile: UserProfileDto): UpdateProfileInput {
  return {
    userName: profile.userName,
    email: profile.email,
    firstName: profile.firstName,
    lastName: profile.lastName,
    career: profile.career,
    image: profile.image,
    password: "",
  };
}

export default function ProfileForm({ profile }: ProfileFormProps) {
  const router = useRouter();
  const [isEditable, setIsEditable] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isPending, startTransition] = useTransition();

  const isOAuthUser = profile.provider !== "credentials";
  const providerLabel = PROVIDER_LABELS[profile.provider];
  const avatarFallback = (
    profile.firstName?.charAt(0) ||
    profile.userName?.charAt(0) ||
    "U"
  ).toUpperCase();

  const careerOptions = useMemo<SelectOption[]>(() => {
    const baseTitles: string[] = [...DEFAULT_CUSTOM_JOB_TITLES, "CEO"];
    if (
      profile.career &&
      !baseTitles.some(
        (title) => title.toLowerCase() === profile.career.toLowerCase(),
      )
    ) {
      baseTitles.push(profile.career);
    }
    return baseTitles.map((title) => ({ value: title, label: title }));
  }, [profile.career]);

  const form = useForm<UpdateProfileInput>({
    defaultValues: buildDefaultValues(profile),
    resolver: zodResolver(updateProfileSchema),
    mode: "onTouched",
  });

  const handleToggleEdit = () => {
    if (isEditable) {
      form.reset(buildDefaultValues(profile));
      setShowPassword(false);
      setIsEditable(false);
      return;
    }
    setIsEditable(true);
  };

  const handleCancel = () => {
    form.reset(buildDefaultValues(profile));
    setShowPassword(false);
    setIsEditable(false);
  };

  const onSubmit = (values: UpdateProfileInput) => {
    form.clearErrors("root");

    startTransition(async () => {
      const payload: UpdateProfileInput = isOAuthUser
        ? {
            ...values,
            email: profile.email,
            image: profile.image,
          }
        : values;

      const result = await updateProfileAction(payload);

      if (!result.success) {
        if (typeof result.message === "object" && result.message !== null) {
          const { fieldErrors, formErrors } = result.message;

          if (fieldErrors) {
            (
              Object.keys(fieldErrors) as Array<keyof UpdateProfileInput>
            ).forEach((field) => {
              const message = fieldErrors[field]?.[0];
              if (message) {
                form.setError(field, { type: "server", message });
              }
            });
          }

          if (formErrors?.length) {
            toast.add({
              title: formErrors.join(" "),
              type: "error",
              timeout: 5000,
            });
          }
        } else if (typeof result.message === "string") {
          toast.add({
            title: result.message,
            type: "error",
            timeout: 5000,
          });
        }
        return;
      }

      toast.add({
        title: result.message,
        type: "success",
        timeout: 4000,
      });

      form.reset(buildDefaultValues(result.data));
      setShowPassword(false);
      setIsEditable(false);
      router.refresh();
    });
  };

  // const passwordToggle = (
  //   <button
  //     type="button"
  //     aria-label={showPassword ? "پنهان کردن رمز عبور" : "نمایش رمز عبور"}
  //     onClick={() => setShowPassword((prev) => !prev)}
  //     className="text-muted-foreground hover:text-foreground transition-colors"
  //   >
  //     {showPassword ? (
  //       <EyeOff className="size-4" />
  //     ) : (
  //       <Eye className="size-4" />
  //     )}
  //   </button>
  // );

  return (
      <Card className="grow py-0!">
        <CardHeader className="bg-surface-sunken flex flex-row items-center justify-between border-b py-2">
          <div className="flex items-center gap-2.5">
            <CardTitle className="font-semibold text-neutral-700 dark:text-neutral-100">
              حساب کاربری
            </CardTitle>
            {isOAuthUser && (
              <Badge variant="secondary" className="text-xs">
                ورود با {providerLabel}
              </Badge>
            )}
          </div>

          <Button
            type="button"
            variant={isEditable ? "secondary" : "outline"}
            onClick={handleToggleEdit}
            disabled={isPending}
            aria-label={isEditable ? "بستن حالت ویرایش" : "ویرایش حساب کاربری"}
          >
            <SquarePen className="size-4" />
            <span>{isEditable ? "در حال ویرایش" : "ویرایش"}</span>
          </Button>
        </CardHeader>

        <CardContent className="px-4 pt-2 pb-4">
          <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
            <Table className="text-muted-foreground align-middle text-sm">
              <TableBody>
                <EditableTableRow
                  label="تصویر پروفایل"
                  showEditModal={isEditable && !isOAuthUser}
                  isLoading={isPending}
                  content={
                    <div className="flex flex-wrap items-center gap-3">
                      <Avatar className="border-border size-12 border">
                        <AvatarImage
                          src={profile.image || DEFAULT_USER_AVATAR}
                          alt={profile.userName}
                        />
                        <AvatarFallback>{avatarFallback}</AvatarFallback>
                      </Avatar>
                      {isOAuthUser && (
                        <span className="text-muted-foreground inline-flex items-center gap-1.5 text-xs">
                          <Lock className="size-3.5" />
                          تصویر پروفایل توسط {providerLabel} مدیریت می‌شود و
                          قابل ویرایش نیست.
                        </span>
                      )}
                    </div>
                  }
                >
                  <FormImageInput
                    control={form.control}
                    name="image"
                    haveLabel={false}
                    required={false}
                    fallbackText={avatarFallback}
                    disabled={isPending}
                  />
                </EditableTableRow>

                <EditableTableRow
                  label="نام کاربری"
                  showEditModal={isEditable}
                  isLoading={isPending}
                  content={profile.userName}
                >
                  <FormInput
                    control={form.control}
                    haveLabel={false}
                    name="userName"
                    placeholder="نام کاربری را وارد کنید"
                    disabled={isPending}
                  />
                </EditableTableRow>

                <EditableTableRow
                  label="نام"
                  showEditModal={isEditable}
                  isLoading={isPending}
                  content={profile.firstName}
                >
                  <FormInput
                    control={form.control}
                    haveLabel={false}
                    required={false}
                    name="firstName"
                    placeholder="نام را وارد کنید"
                    disabled={isPending}
                  />
                </EditableTableRow>

                <EditableTableRow
                  label="نام خانوادگی"
                  showEditModal={isEditable}
                  isLoading={isPending}
                  content={profile.lastName}
                >
                  <FormInput
                    control={form.control}
                    haveLabel={false}
                    required={false}
                    name="lastName"
                    placeholder="نام خانوادگی را وارد کنید"
                    disabled={isPending}
                  />
                </EditableTableRow>

                <EditableTableRow
                  label="حرفه / نقش شغلی"
                  showEditModal={isEditable}
                  isLoading={isPending}
                  content={profile.career}
                >
                  <CustomSelector
                    control={form.control}
                    haveLabel={false}
                    required={false}
                    name="career"
                    options={careerOptions}
                    isCreatable
                    placeholder="مثلاً Frontend، Backend، Product Manager، CEO"
                    disabled={isPending}
                  />
                </EditableTableRow>

                <EditableTableRow
                  label="ایمیل"
                  showEditModal={isEditable && !isOAuthUser}
                  isLoading={isPending}
                  content={
                    <div className="flex flex-wrap items-center gap-2">
                      <span dir="ltr">{profile.email}</span>
                      {isOAuthUser && isEditable && (
                        <span className="text-muted-foreground inline-flex items-center gap-1 text-xs">
                          <Lock className="size-3.5" />
                          غیرقابل تغییر در حساب {providerLabel}
                        </span>
                      )}
                    </div>
                  }
                >
                  <FormInput
                    control={form.control}
                    haveLabel={false}
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    className="text-left"
                    disabled={isPending || isOAuthUser}
                  />
                </EditableTableRow>

                {/* <EditableTableRow
                  label="رمز عبور"
                  showEditModal={isEditable}
                  isLoading={isPending}
                  content={
                    profile.hasPassword ? (
                      <span dir="ltr" className="tracking-widest">
                        ••••••••
                      </span>
                    ) : (
                      <span className="text-muted-foreground text-xs">
                        تنظیم نشده
                      </span>
                    )
                  }
                >
                  <FormInput
                    control={form.control}
                    haveLabel={false}
                    required={false}
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="برای تغییر، رمز عبور جدید را وارد کنید (اختیاری)"
                    suffix={passwordToggle}
                    className="text-left"
                    disabled={isPending}
                  />
                </EditableTableRow> */}
              </TableBody>
            </Table>
          </form>
        </CardContent>
        {isEditable && (
          <CardFooter className="flex flex-wrap items-center justify-end gap-2.5">
            <Button
              variant="outline"
              type="button"
              disabled={isPending}
              onClick={handleCancel}
            >
              <X className="size-4" />
              انصراف
            </Button>
            <Button
              variant="outline"
              type="button"
              disabled={isPending}
              onClick={() => {
                form.reset(buildDefaultValues(profile));
                setShowPassword(false);
              }}
            >
              <RotateCcw className="size-4" />
              بازنشانی
            </Button>
            <Button type="submit" disabled={isPending}>
              <Save className="size-4" />
              {isPending ? "در حال ذخیره..." : "ذخیره تغییرات"}
            </Button>
          </CardFooter>
        )}
      </Card>
  );
}

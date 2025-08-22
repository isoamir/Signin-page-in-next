"use client";
import Button from "@/ui/Button";
import RHFTextField from "@/ui/RHFTextField";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import SpinnerMini from "@/ui/SpinnerMini";
import { singinApi } from "@/services/authService";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

const schema = yup
  .object({
    email: yup.string().email("ایمیل نامعتبر است").required("ایمیل الزامی است"),
    password: yup.string().required("رمز عبور الزامی است"),
  })
  .required();

function Signin() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onTouched",
  });

  const router = useRouter();

  const onSubmit = async (values) => {
    try {
      const data = await singinApi(values);

      // فرض می‌کنیم توکن رو توی کوکی/لوکال‌استوریج ذخیره می‌کنی
      localStorage.setItem("token", data.token);

      toast.success("خوش آمدید.");
      router.push("/welcome");
    } catch (err) {
      toast.error(err?.response?.data?.message || "خطایی رخ داد");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 px-6 py-8 bg-white shadow-md rounded-2xl">
      <h1 className="text-2xl font-bold text-secondary-600 text-center mb-8">
        ورود
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <RHFTextField
          label="ایمیل"
          name="email"
          register={register}
          dir="ltr"
          isRequired
          errors={errors}
        />
        <RHFTextField
          label="رمز عبور"
          name="password"
          register={register}
          type="password"
          dir="ltr"
          isRequired
          errors={errors}
        />

        <div>
          {isSubmitting ? (
            <SpinnerMini />
          ) : (
            <Button type="submit" variant="primary" className="w-full">
              تایید
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}

export default Signin;

import React, { useContext } from "react";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";
import { PopXPassword, PopXInput } from "../components/FloatingInput"
import { Radio } from "antd";
import { UserContext } from "../context/UserContext";

export default function RegisterUser() {
    const { setUser } = useContext(UserContext);

    const {
        handleSubmit,
        control,
        formState: { errors, isValid },
    } = useForm({
        mode: "onChange",
        defaultValues: {
            fullName: "",
            phone: "",
            email: "",
            password: "",
            company: "",
            agency: "yes",
        },
    });

    const navigate = useNavigate();

    const onSubmit = (data) => {
        setUser(data)
        navigate("/profile");

    };

    return (
        <PageWrapper>
            <div className="w-full max-w-md min-h-screen bg-white p-5 flex flex-col mx-auto">

                <header className="mb-8 mt-4">
                    <h2 className="text-[28px] font-bold leading-tight text-[#1d2226]">
                        Create your <br /> PopX account
                    </h2>
                </header>

                <form onSubmit={handleSubmit(onSubmit)} className="flex-1 flex flex-col">
                    <div className="space-y-1">
                        <PopXInput
                            name="fullName"
                            label={
                                <>
                                    Full Name
                                </>
                            }
                            control={control}
                            errors={errors}
                            rules={{ required: "Full name is required" }}
                        />

                        <PopXInput
                            name="phone" label="Phone number" control={control} errors={errors}
                            rules={{
                                required: "Phone is required",
                                pattern: { value: /^[0-9]{10}$/, message: "Must be 10 digits" }
                            }}
                        />

                        <PopXInput
                            name="email" label="Email address" control={control} errors={errors}
                            rules={{
                                required: "Email is required",
                                pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" }
                            }}
                        />

                        <PopXPassword
                            name="password" label="Password" control={control} errors={errors}
                            rules={{ required: "Password is required", minLength: { value: 6, message: "Min 6 chars" } }}
                        />

                        <PopXInput
                            name="company" label="Company name" control={control} errors={errors}
                        />

                        {/* Agency Radio Section */}
                        <div className="mt-4 mb-6">
                            <p className="text-[14px] font-semibold text-[#1d2226] mb-3">
                                Are you an Agency?<span className="text-red-500">*</span>
                            </p>
                            <Controller
                                name="agency"
                                control={control}
                                render={({ field }) => (
                                    <Radio.Group {...field} className="flex gap-6 custom-radio">
                                        <Radio value="yes" className="!text-[14px] font-medium">Yes</Radio>
                                        <Radio value="no" className="!text-[14px] font-medium">No</Radio>
                                    </Radio.Group>
                                )}
                            />
                        </div>
                    </div>

                    {/* Fixed-to-bottom Style Button */}
                    <div className="mt-auto pt-2 pb-4">
                        <button
                            type="submit"
                            disabled={!isValid}
                            className={`w-full py-3.5 rounded-lg text-[16px] font-semibold transition-all
                            ${isValid
                                    ? "bg-[#6c2cff] text-white hover:bg-[#5a21d6] shadow-lg shadow-purple-100"
                                    : "bg-[#cbcbcb] text-white cursor-not-allowed"}`}
                        >
                            Create Account
                        </button>
                    </div>
                </form>
            </div>
        </PageWrapper>
    );
}
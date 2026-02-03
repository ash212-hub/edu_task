import React, { useContext } from "react";
import { Button } from "@mui/material";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";
import { UserContext } from "../context/UserContext";
// Import the custom components we built
import { PopXInput, PopXPassword } from "../components/FloatingInput";

export default function Login() {
    const navigate = useNavigate();
    const { setUser } = useContext(UserContext);

    const {
        handleSubmit,
        control,
        formState: { errors, isValid },
    } = useForm({
        mode: "onChange",
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = (data) => {
        setUser(data); // Global context update
        navigate("/profile");
    };

    return (
        <PageWrapper>
            <div className="h-full p-6 bg-white flex flex-col justify-between min-h-[85vh]">
                <div>
                    <h2 className="text-[28px] font-bold mb-3 leading-tight text-[#1d2226]">
                        Signin to your <br /> PopX account
                    </h2>

                    <p className="text-[14px] text-gray-500 mb-8 w-[230px]">
                        Enter your credentials to access your account.
                    </p>

                    <div className="flex flex-col gap-2">
                        {/* Custom MUI Email Input */}
                        <PopXInput
                            name="email"
                            label="Email Address"
                            control={control}
                            errors={errors}
                            rules={{
                                required: "Email is required",
                                pattern: {
                                    value: /^\S+@\S+\.\S+$/,
                                    message: "Enter a valid email",
                                },
                            }}
                        />

                        {/* Custom MUI Password Input */}
                        <PopXPassword
                            name="password"
                            label="Password"
                            control={control}
                            errors={errors}
                            rules={{
                                required: "Password is required",
                                minLength: { value: 6, message: "Minimum 6 characters" },
                            }}
                        />
                    </div>
                </div>

                {/* Styled MUI Button */}
                <div className="mt-6">
                    <Button
                        fullWidth
                        onClick={handleSubmit(onSubmit)}
                        disabled={!isValid}
                        sx={{
                            height: "46px",
                            borderRadius: "8px",
                            textTransform: "none",
                            fontSize: "16px",
                            fontWeight: 600,
                            backgroundColor: isValid ? "#6c2cff" : "#cbcbcb",
                            color: "#fff",
                            "&:hover": {
                                backgroundColor: isValid ? "#5a21d6" : "#cbcbcb",
                            },
                            "&.Mui-disabled": {
                                backgroundColor: "#cbcbcb",
                                color: "#fff",
                                cursor: "not-allowed",

                            }
                        }}
                    >
                        Login
                    </Button>
                </div>
            </div>
        </PageWrapper>
    );
}
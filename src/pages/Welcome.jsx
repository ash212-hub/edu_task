import React from "react";
import { useNavigate } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";

export default function Welcome() {
    const navigate = useNavigate();

    return (
        <PageWrapper>
            <div className="h-full flex flex-col justify-end p-6 bg-[#f7f8f9]">
                <div>
                    <h2 className="text-[22px] font-semibold mb-1 text-[#1d2226]">
                        Welcome to PopX
                    </h2>

                    <p className="text-[14px] text-gray-500 mb-6 leading-[20px]">
                        Lorem ipsum dolor sit amet, <br />
                        consectetur adipiscing elit.
                    </p>

                    <button
                        onClick={() => navigate("/register")}
                        className="w-full h-12 mb-3 rounded-lg bg-[#6c2cff] text-white font-medium active:scale-95 transition"
                    >
                        Create Account
                    </button>

                    <button
                        onClick={() => navigate("/login")}
                        className="w-full h-12 rounded-lg bg-[#e7dbff] text-[#1d2226] font-medium active:scale-95 transition"
                    >
                        Already Registered? Login
                    </button>
                </div>
            </div>
        </PageWrapper>
    );
}

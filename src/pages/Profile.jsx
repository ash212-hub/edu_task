import React, { useContext, useState, useEffect, useCallback } from "react";
import PageWrapper from "../components/PageWrapper";
import { Avatar } from "antd";
import { CameraOutlined } from "@ant-design/icons";
import { UserContext } from "../context/UserContext";

export default function Profile() {
    const { user } = useContext(UserContext);
    const [gender, setGender] = useState("unknown");

    // Improved fallback: Use common name lists (non-random)
    const guessGender = useCallback((name = "", email = "") => {
        const text = (name + " " + email).toLowerCase().trim();

        const femaleNames = ["mary", "anna", "sara", "priya", "neha", "anita", "kavya", "riya", "pooja", "divya", "emma", "lisa", "sarah"];
        const maleNames = ["john", "mike", "rahul", "arjun", "rohit", "aman", "alex", "daniel", "david", "james"];

        if (femaleNames.some(n => text.includes(n))) return "female";
        if (maleNames.some(n => text.includes(n))) return "male";

        return "unknown"; // Better than random
    }, []);

    // API call with abort controller
    useEffect(() => {
        if (!user?.fullName && !user?.email) return;

        const controller = new AbortController();
        const predict = async () => {
            try {
                const name = user.fullName?.split(" ")[0] || user.email?.split("@")[0] || "";
                if (!name) return;

                const res = await fetch(
                    `https://api.genderize.io/?name=${encodeURIComponent(name)}`,
                    { signal: controller.signal }
                );
                if (!res.ok) throw new Error("API error");

                const data = await res.json();
                setGender(data.gender || "unknown");
            } catch (e) {
                if (e.name !== "AbortError") {
                    setGender(guessGender(user.fullName, user.email));
                }
            }
        };

        predict();

        return () => controller.abort();
    }, [user, guessGender]);

    // Better gendered avatars (free API, username-based with gender)
    const avatarUrl = user?.fullName
        ? `https://avatar-placeholder.iran.liara.run/public?username=${encodeURIComponent(
            user.fullName
        )}&gender=${gender === "female"
            ? "woman"
            : gender === "male"
                ? "man"
                : "human"   // fallback for unknown
        }`
        : gender === "female"
            ? "https://i.pravatar.cc/150?img=47"
            : gender === "male"
                ? "https://i.pravatar.cc/150?img=12"
                : "https://i.pravatar.cc/150?img=5"; // neutral fallback


    return (
        <PageWrapper>
            <div className="h-full bg-white">
                <div className="px-4 py-3 border-b">
                    <h2 className="font-semibold text-lg">Account Settings</h2>
                </div>

                <div className="px-4 py-4 flex gap-3 border-b">
                    <div className="relative">
                        <Avatar size={64} src={avatarUrl} />
                        <div className="absolute -bottom-1 -right-1 bg-[#6c2cff] w-6 h-6 rounded-full flex items-center justify-center">
                            <CameraOutlined className="text-white text-xs" />
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold">
                            {user?.fullName?.trim() ||
                                (user?.email ? user.email.split("@")[0] : "Guest User")}
                        </h3>
                        <p className="text-sm text-gray-500">
                            {user?.email || "guest@mail.com"}
                        </p>
                    </div>
                </div>

                {/* Replace lorem ipsum with dynamic user info */}
                <div className="p-5 text-sm text-gray-600">
                    {gender !== "unknown" && (
                        <p>
                            Gender prediction:{" "}
                            <span className="font-medium capitalize">{gender}</span>
                        </p>
                    )}
                    {user?.fullName && (
                        <p>Welcome back, {user.fullName}! Manage your profile settings below.</p>
                    )}
                </div>

                <div className="border-t border-dashed mt-6"></div>
            </div>
        </PageWrapper>
    );
}

import React from "react";
import { TextField } from "@mui/material";
import { Controller } from "react-hook-form";

const sharedStyles = (hasError) => ({
    "& .MuiInputBase-root": {
        height: "45px",
        fontSize: "14px",
        borderRadius: "8px",
        backgroundColor: "#f7f8f9",
        transition: "all 0.2s ease",
    },
    "& .MuiInputBase-root.Mui-focused": {
        backgroundColor: "#fff",
    },
    // --- Border Colors: Set to Black ---
    "& .MuiOutlinedInput-notchedOutline": {
        borderColor: hasError ? "#ef4444" : "#cbcbcb",
    },
    "& .MuiInputBase-root:hover .MuiOutlinedInput-notchedOutline": {
        borderColor: hasError ? "#ef4444" : "#cbcbcb",
    },
    "& .MuiInputBase-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
        borderColor: hasError ? "#ef4444" : "#cbcbcb",
    },
    // --- Label Logic ---
    "& .MuiFormLabel-root": {
        fontSize: "13px",
        fontWeight: 500,
        color: hasError ? "#ef4444" : "#000000",
        backgroundColor: "#fff",
        padding: "0 4px",
    },
    "& .MuiFormLabel-root.Mui-focused": {
        color: hasError ? "#ef4444" : "#6c2cff",
    },
    // --- The Star Logic ---
    // This targets the star inside our label specifically when focused
    "& .MuiFormLabel-root .star": {
        color: "#ef4444",
        opacity: 0,
        transition: "opacity 0.2s ease",
    },
    "& .MuiFormLabel-root.Mui-focused .star": {
        opacity: 1,
    },
    "& .MuiFormHelperText-root": {
        minHeight: "20px",
        fontSize: "10px",
        margin: "4px 0 0 4px",
    },
});

export const PopXInput = ({ name, label, control, rules, errors, type = "text" }) => (
    <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field }) => (
            <div className="flex flex-col w-full">
                <TextField
                    {...field}
                    type={type}
                    // Apply a simple class "star" to the asterisk
                    label={
                        <span>
                            {label} <span className="star">*</span>
                        </span>
                    }
                    variant="outlined"
                    size="small"
                    fullWidth
                    error={!!errors[name]}
                    helperText={errors[name]?.message || " "}
                    sx={sharedStyles(!!errors[name])}
                />
            </div>
        )}
    />
);

export const PopXPassword = ({ name, label, control, rules, errors }) => (
    <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field }) => (
            <div className="flex flex-col w-full">
                <TextField
                    {...field}
                    type="password"
                    label={
                        <span>
                            {label} <span className="star">*</span>
                        </span>
                    }
                    variant="outlined"
                    size="small"
                    fullWidth
                    error={!!errors[name]}
                    helperText={errors[name]?.message || " "}
                    sx={sharedStyles(!!errors[name])}
                />
            </div>
        )}
    />
);
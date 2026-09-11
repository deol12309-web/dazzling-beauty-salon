"use client";

import { useRef, useCallback, useMemo } from "react";

interface OTPInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

export default function OTPInput({ length = 6, value, onChange, error, disabled }: OTPInputProps) {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const localValues = useMemo(() => {
    const chars = value.split("").slice(0, length);
    return [...chars, ...Array(length - chars.length).fill("")];
  }, [value, length]);

  const focusNext = useCallback(
    (index: number) => {
      if (index < length - 1) {
        inputs.current[index + 1]?.focus();
      }
    },
    [length]
  );

  const focusPrev = useCallback((index: number) => {
    if (index > 0) {
      inputs.current[index - 1]?.focus();
    }
  }, []);

  const handleChange = useCallback(
    (index: number, inputValue: string) => {
      const digits = inputValue.replace(/\D/g, "");
      if (digits.length > 1) {
        // Multi-digit paste or SMS auto-fill on mobile
        const pasted = digits.slice(0, length);
        onChange(pasted);
        const nextIdx = pasted.length < length ? pasted.length : length - 1;
        inputs.current[nextIdx]?.focus();
        return;
      }

      const digit = digits.slice(-1);
      const newValues = [...localValues];
      newValues[index] = digit;
      onChange(newValues.join(""));

      if (digit) {
        focusNext(index);
      }
    },
    [localValues, onChange, focusNext, length]
  );

  const handleKeyDown = useCallback(
    (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Backspace") {
        if (localValues[index]) {
          const newValues = [...localValues];
          newValues[index] = "";
          onChange(newValues.join(""));
        } else {
          focusPrev(index);
        }
      } else if (e.key === "ArrowLeft") {
        focusPrev(index);
      } else if (e.key === "ArrowRight") {
        focusNext(index);
      }
    },
    [localValues, onChange, focusPrev, focusNext]
  );

  const handlePaste = useCallback(
    (e: React.ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
      if (!pasted) return;

      onChange(pasted);

      const nextEmpty = pasted.length < length ? pasted.length : length - 1;
      inputs.current[nextEmpty]?.focus();
    },
    [length, onChange]
  );

  return (
    <div className="space-y-3">
      <div className="flex gap-1.5 sm:gap-2 justify-center max-w-full overflow-x-auto py-1">
        {Array.from({ length }).map((_, index) => (
          <input
            key={index}
            ref={(el) => {
              inputs.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={index === 0 ? length : 1}
            autoComplete="one-time-code"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            value={localValues[index] ?? ""}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            disabled={disabled}
            aria-label={`OTP digit ${index + 1}`}
            className={`otp-input ${localValues[index] ? "filled" : ""} ${error ? "error" : ""} ${
              disabled ? "opacity-50 cursor-not-allowed" : ""
            }`}
          />
        ))}
      </div>
      {error && (
        <p role="alert" className="text-center text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

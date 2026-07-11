"use client"

import * as React from "react"
import * as SwitchPrimitive from "@radix-ui/react-switch"
import { useTheme } from "next-themes"
import { Sun, Moon } from "lucide-react"
import { cn } from "@/lib/utils"

function ThemeSwitch({
  className,
  size = "default",
  ...props
}: React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default"
}) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const isDark = (resolvedTheme || theme) === "dark"

  const handleCheckedChange = (checked: boolean) => {
    setTheme(checked ? "dark" : "light")
  }

  return (
    <SwitchPrimitive.Root
      checked={isDark}
      onCheckedChange={handleCheckedChange}
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 data-[size=default]:h-[22px] data-[size=default]:w-[42px] data-[size=sm]:h-[16px] data-[size=sm]:w-[30px] bg-primary data-[state=unchecked]:bg-input data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 select-none cursor-pointer",
        className
      )}
      {...props}
    >
      <span className="absolute inset-0 flex justify-between items-center px-1 pointer-events-none opacity-60">
        <Sun className={cn("text-white", size === "default" ? "size-3.5" : "size-2.5")} />
        <Moon className={cn("text-", size === "default" ? "size-3.5" : "size-2.5")} />
      </span>

      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block rounded-full bg-secondary ring-0 transition-transform shadow-sm",
          "group-data-[size=default]/switch:size-[18px] group-data-[size=sm]/switch:size-[12px]",
          "translate-x-0.5 data-[state=checked]:group-data-[size=default]/switch:translate-x-[20px] data-[state=checked]:group-data-[size=sm]/switch:translate-x-[14px]"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export default ThemeSwitch;
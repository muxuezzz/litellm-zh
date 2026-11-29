"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { TelemetrySettings } from "@/app/(dashboard)/hooks/telemetry/useTelemetrySettings";
import { useTelemetrySettings } from "@/app/(dashboard)/hooks/telemetry/useTelemetrySettings";

export function TelemetryEnvNotice({ settings }: { settings: TelemetrySettings }) {
  if (settings.environment_variables.length === 0) return null;
  return (
    <Alert>
      <AlertTitle>
        {settings.vetoed
          ? "遥测已被环境变量关闭"
          : "已设置遥测环境变量"}
      </AlertTitle>
      <AlertDescription>
        Set on this proxy: {settings.environment_variables.join(", ")}.{" "}
        {settings.set_by_environment
          ? "这些设置会覆盖此页面上的设置，在移除之前这些设置为只读。"
          : "下方的分组仍可在此更改。"}
      </AlertDescription>
    </Alert>
  );
}

export default function TelemetryEnvBanner() {
  const { data } = useTelemetrySettings();
  if (data === undefined) return null;
  return (
    <div className="px-4 pt-4 empty:hidden">
      <TelemetryEnvNotice settings={data} />
    </div>
  );
}

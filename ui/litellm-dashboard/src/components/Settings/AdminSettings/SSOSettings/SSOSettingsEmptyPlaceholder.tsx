import { Shield } from "lucide-react";

import { Button } from "@/components/ui/button";

interface SSOSettingsEmptyPlaceholderProps {
  onAdd: () => void;
}

export default function SSOSettingsEmptyPlaceholder({ onAdd }: SSOSettingsEmptyPlaceholderProps) {
  return (
    <div className="flex w-full flex-col items-center rounded-lg border border-dashed border-border bg-card p-12 text-center">
      <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted">
        <Shield className="size-6 text-muted-foreground" />
      </div>
      <h4 className="text-base font-semibold text-foreground">{"未找到 SSO 配置"}</h4>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">{"配置单点登录（SSO），让团队成员可通过身份提供商无缝登录。"}</p>
      <Button size="lg" onClick={onAdd} className="mt-4">{"配置 SSO"}</Button>
    </div>
  );
}

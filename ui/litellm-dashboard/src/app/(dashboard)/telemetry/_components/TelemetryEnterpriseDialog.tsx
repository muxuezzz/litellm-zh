"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function TelemetryEnterpriseDialog({
  open,
  onOpenChange,
  premiumUser,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  premiumUser: boolean;
}) {
  return (
    <Dialog open={open} onOpenChange={(next) => onOpenChange(next)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {premiumUser ? "联系您的企业代表" : "遥测是企业版专属功能"}
          </DialogTitle>
          <DialogDescription>
            {premiumUser
              ? "无法在此页面开启遥测。请联系您的 LiteLLM 企业代表为此代理开启。"
              : "遥测仅在 LiteLLM Enterprise 中可用，而此代理未使用企业许可证。"}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>
  );
}

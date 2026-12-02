import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCallback, useRef, useState } from "react";

const useConfirm = ({
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  confirmVariant = "default",
}) => {
  const [open, setOpen] = useState(false);
  const resolveConfirmation = useRef(null);

  const settleConfirmation = useCallback((confirmed) => {
    const resolve = resolveConfirmation.current;
    resolveConfirmation.current = null;
    setOpen(false);
    resolve?.(confirmed);
  }, []);

  const confirm = useCallback(
    () =>
      new Promise((resolve) => {
        resolveConfirmation.current = resolve;
        setOpen(true);
      }),
    [],
  );

  const ConfirmationDialog = (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          settleConfirmation(false);
        }
      }}
    >
      <DialogContent className="gap-5 sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" type="button" />}>
            {cancelText}
          </DialogClose>
          <Button
            type="button"
            variant={confirmVariant}
            onClick={() => settleConfirmation(true)}
          >
            {confirmText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );

  return { confirm, ConfirmationDialog };
};

export default useConfirm;

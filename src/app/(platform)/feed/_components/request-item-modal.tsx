"use client";

import { Button } from "@/src/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/dialog";
import { useState } from "react";
import RequestItemForm from "./request-form";

type RequestItemModalProps = {
  listingId: string;
  itemName: string;
  sellerName: string;
};

export default function RequestItemModal({
  listingId,
  itemName,
  sellerName,
}: RequestItemModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="col-span-2 w-full py-2 bg-brand-primary hover:bg-brand-dark rounded-lg text-white hover:text-white font-bold">
          Request Item
        </Button>
      </DialogTrigger>

      <DialogContent className="bg-white sm:max-w-106.25">
        <DialogHeader>
          <DialogTitle>Request Item</DialogTitle>
          <RequestItemForm
            listingId={listingId}
            itemName={itemName}
            sellerName={sellerName}
            onSuccess={() => setOpen(false)}
          />
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/dialog";
import { Button } from "@/src/components/ui/button";
import { useState } from "react";
import OrderForm from "./order-form";

type OrderNowModalProps = {
  listingId: string;
  itemName: string;
  price: number;
  stock: number;
};

export default function OrderNowModal({ listingId, itemName, price, stock }: OrderNowModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="col-span-2 w-full py-2 bg-brand-primary hover:bg-brand-dark rounded-lg text-white hover:text-white font-bold">
          Order Now
        </Button>
      </DialogTrigger>

      <DialogContent className="bg-white sm:max-w-106.25">
        <DialogHeader>
          <DialogTitle>Place Order</DialogTitle>
          <OrderForm
            listingId={listingId}
            itemName={itemName}
            pricePerUnit={price}
            maxStock={stock}
            onSuccess={() => setOpen(false)}
          />
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { createOrderAction } from "@/src/lib/actions/order.actions";
import { CreateOrderInput, createOrderSchema } from "@/src/lib/validators/order.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { PhilippinePeso } from "lucide-react";
import { useTransition } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { BsFillLightningFill } from "react-icons/bs";
import { toast } from "sonner";

type OrderFormProps = {
  listingId: string;
  pricePerUnit: number;
  maxStock: number;
  itemName: string;
  onSuccess: () => void;
};

export default function OrderForm({
  listingId,
  pricePerUnit,
  itemName,
  maxStock,
  onSuccess,
}: OrderFormProps) {
  const [isPending, startTransition] = useTransition();

  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateOrderInput>({
    resolver: zodResolver(createOrderSchema),
    defaultValues: {
      listingId,
      quantity: 1,
      meetupLocation: "",
      paymentMethod: "Cash on Meetup",
    },
  });

  const quantity = useWatch({
    control,
    name: "quantity",
    defaultValue: 1,
  });
  const total = (quantity || 0) * pricePerUnit;

  const handleIncrement = () => {
    if (quantity < maxStock) setValue("quantity", quantity + 1, { shouldValidate: true });
  };

  const handleDecrement = () => {
    if (quantity > 1) setValue("quantity", quantity - 1, { shouldValidate: true });
  };

  const onSubmit = (data: CreateOrderInput) => {
    startTransition(async () => {
      console.log("[ORDER]", data);

      const result = await createOrderAction(data);

      if (result.success) {
        onSuccess();
        toast.success("Ordered Successfully");
      } else {
        toast.error(result.message);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="">
      <ReservationAlert />

      <div className="flex justify-between items-center mt-4 mb-6">
        <div className="">
          <span className="uppercase text-xs font-bold text-gray-500">ITEM</span>
          <h1 className="text-black text-base font-bold">{itemName}</h1>
          <span className="text-brand-primary flex items-center font-bold">
            <PhilippinePeso size={14} strokeWidth={3} />
            {pricePerUnit}
          </span>
        </div>

        <div className="py-2 text-end">
          <label className="text-xs text-right! font-bold text-gray-500">Quantity</label>
          <div className="border border-gray-200 my-1 py-2 px-3 rounded-xl text-sm text-gray-700 flex gap-2">
            <button
              type="button"
              onClick={handleIncrement}
              className="font-bold px-2 hover:bg-gray-100 rounded-lg"
            >
              +
            </button>

            <span className="font-bold">{quantity}</span>

            <button
              type="button"
              onClick={handleDecrement}
              className="font-bold px-2 hover:bg-gray-100 rounded-lg"
            >
              -
            </button>
            <input type="hidden" {...register("quantity", { valueAsNumber: true })} />

            {errors.quantity && <span className="text-red-500">{errors.quantity.message}</span>}
          </div>
        </div>
      </div>

      <hr className="h-px w-full bg-gray-200 rounded-full" />

      <div className="flex justify-between items-stretch mt-3 mb-6">
        <div className="space-y-2">
          <Label className="uppercase text-gray-500 font-bold text-xs">PAYMENT</Label>

          <Controller
            name="paymentMethod"
            control={control}
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value} required>
                <SelectTrigger
                  id="paymentMethod"
                  className="min-w-40 text-sm bg-gray-50 m-0 px-4 py-2 border border-gray-200 rounded-lg"
                >
                  <SelectValue placeholder="Cash on Metup" />
                </SelectTrigger>
                <SelectContent>
                  {["GCash", "Cash on Meetup"].map((paymentMethod) => (
                    <SelectItem key={paymentMethod} value={paymentMethod}>
                      {paymentMethod}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />

          {errors.paymentMethod && (
            <span className="text-red-500">{errors.paymentMethod.message}</span>
          )}
        </div>

        <div className="space-y-2">
          <Label className="uppercase text-gray-500 font-bold text-xs">LOCATION</Label>
          <Input
            className="bg-gray-50 border px-4! py-2! h-auto m-0 text-sm border-gray-200 shadow-none"
            placeholder="NU Manila Garden"
            {...register("meetupLocation")}
            required
          />
        </div>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-base font-bold text-gray-500">Total Amount</span>
        <span className="text-2xl font-bold text-brand-primary flex items-center">
          <PhilippinePeso size={24} strokeWidth={3} />
          {total}
        </span>
      </div>

      <Button
        disabled={isPending}
        type="submit"
        className="bg-green-600 hover:bg-green-800 shadow text-white font-bold text-sm w-full mt-6"
      >
        Confirm Order
      </Button>
    </form>
  );
}

function ReservationAlert() {
  return (
    <div className="w-full rounded-lg bg-green-100 flex gap-2 p-4">
      <BsFillLightningFill className="text-green-600" size={32} />
      <p className="text-green-800">
        <span className="font-bold">Instant Reservation: </span>
        Clicking confirm will immediately reserve stocks for you. Please ensure you show up to the
        meetup.
      </p>
    </div>
  );
}

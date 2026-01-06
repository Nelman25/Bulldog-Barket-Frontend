import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { createOfferAction } from "@/src/lib/actions/offer.actions";
import { CreateOfferInput, createOfferSchema } from "@/src/lib/validators/offer.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { IoMdInformationCircle } from "react-icons/io";
import { toast } from "sonner";

type RequestItemFormProps = {
  listingId: string;
  itemName: string;
  sellerName: string;
  onSuccess: () => void;
};

export default function RequestItemForm({
  listingId,
  itemName,
  sellerName,
  onSuccess,
}: RequestItemFormProps) {
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateOfferInput>({
    resolver: zodResolver(createOfferSchema),
    defaultValues: {
      listingId,
      meetupLocation: "",
      buyerNote: "",
    },
  });

  const onSubmit = (data: CreateOfferInput) => {
    startTransition(async () => {
      const result = await createOfferAction(data);

      if (result.success) {
        onSuccess();
        toast.success("Request Sent Successfully");
      } else {
        toast.error(result.message);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <ReservationAlert sellerName={sellerName} />

      <div className="mt-4">
        <span className="uppercase text-xs font-bold text-gray-500">ITEM</span>
        <h1 className="text-black text-base font-bold">{itemName}</h1>
      </div>

      <div className="mt-2">
        <span className="text-xs text-gray-500 font-bold uppercase">PREFFERED MEETUP LOCATION</span>
        <Input
          required
          {...register("meetupLocation")}
          className="rounded-lg text-sm bg-gray-50 border border-gray-200 text-gray-800"
          placeholder="NU Manila Garden"
        />

        {errors.meetupLocation && (
          <span className="text-xs text-error-main">{errors.meetupLocation.message}</span>
        )}
      </div>

      <div className="mt-2">
        <span className="uppercase text-xs font-bold text-gray-500">MESSAGE TO SELLER</span>
        <Textarea
          required
          {...register("buyerNote")}
          className="text-sm bg-gray-50 border border-gray-200"
        />

        {errors.buyerNote && (
          <span className="text-xs text-error-main">{errors.buyerNote.message}</span>
        )}
      </div>

      <Button
        disabled={isPending}
        type="submit"
        className="bg-brand-primary w-full hover:bg-brand-dark shadow text-white font-bold text-sm mt-6"
      >
        Send Request
      </Button>
    </form>
  );
}

function ReservationAlert({ sellerName }: { sellerName: string }) {
  return (
    <div className="w-full rounded-lg bg-blue-50 flex gap-2 p-4">
      <IoMdInformationCircle className="size-8 text-blue-800" />
      <p className="text-blue-800 text-xs">
        <span className="font-bold">Single Stock Item: </span>
        You are sending a request to <strong>{sellerName}</strong>. If they accept your request, you
        will be notified to proceed with the meetup.
      </p>
    </div>
  );
}

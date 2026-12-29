import type { Cart } from "@/types";

import { formatPrice } from "@/lib/utils";
import { Separator } from "../ui/separator";
import EditTable from "./EditTable";
import { useCardStore } from "@/store/cardStore";

interface CartProps {
  cart: Cart;
}

const imageUrl = import.meta.env.VITE_IMAGE_URL;

function CartItem({ cart }: CartProps) {
  const { updateItem, removeItem } = useCardStore();

  const updateHandler = (quantity: number) => {
    updateItem(cart.id, quantity);
  };

  const deleteHandler = () => {
    removeItem(cart.id);
  };

  return (
    <div className="mb-4 space-y-3">
      <div className="flex gap-4">
        <img
          src={imageUrl + cart.image}
          alt="cart pic"
          loading="lazy"
          decoding="async"
          className="w-16 object-cover"
        />
        <div className="flex flex-col space-y-1">
          <span className="line-clamp-1 text-sm font-medium">{cart.name}</span>
          <span className="text-muted-foreground text-xs">
            {formatPrice(cart.price)} x {cart.quantity} ={" "}
            {formatPrice((cart.price * cart.quantity).toFixed(2))}
          </span>
          {/* <span className="text-muted-foreground line-clamp-1 text-xs capitalize">
            {`${cart.category} / ${cart.subcategory}`}
          </span> */}
        </div>
      </div>
      <div className="">
        <EditTable
          onDelete={deleteHandler}
          quantity={cart.quantity}
          onUpdate={updateHandler}
        />
      </div>
      <Separator />
    </div>
  );
}

export default CartItem;

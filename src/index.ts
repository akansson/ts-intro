// En liten "kvitto"-generator

// String Literal
type DiscountCode = "STUDENT" | "VIP";

interface Customer {
  firstName: string;
  discountCode: DiscountCode;
}

function calcTotal(price: number, taxRate: number): number {
  return price + price * taxRate;
}

function applyDiscount(subtotal: number, code: DiscountCode): number {
  if (!code) return 0;

  // if (code === "STUDENT") return Math.round(subtotal * 0.1);

  // if (code === "VIP") return 50;

  switch (code) {
    case "STUDENT":
      return Math.round(subtotal * 0.1);
    case "VIP":
      return 50;

    default:
      const neverCheck: never = code;
      return neverCheck;
  }

  // return 0;
}

function addTip(total: number, percentage: number): number {
  return total * percentage;
}

function printReceipt(
  // customer: string,
  customer: Customer,
  price: number,
  taxRate: number,
  //  discountCode?: DiscountCode,
  tipPercentage: number
): void {
  const { firstName, discountCode } = customer;

  const subtotal = calcTotal(price, taxRate);
  const tip = addTip(subtotal, tipPercentage);
  const discount = applyDiscount(subtotal, discountCode);
  const total = subtotal - discount;

  console.log("dricks", tip);
  console.log("rabatt", discount);

  console.log(
    "Tack " +
      firstName.toUpperCase() +
      "! Att betala: " +
      total.toFixed(2) +
      " kr"
  );
}

const customer: Customer = {
  firstName: "alex",
  discountCode: "VIP",
};

// OBS: Medvetet "slarv": pris som sträng i stället för number.
printReceipt(customer, 199, 0.25, 0.1);

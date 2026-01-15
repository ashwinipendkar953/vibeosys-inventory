export const calculateMaterialAmounts = (qty, price) => {
  const totalPrice = qty * price;
  const tax = totalPrice * 0.1; // 10% tax
  const totalAmount = totalPrice + tax;

  return {
    totalPrice,
    tax,
    totalAmount,
  };
};

export const calculateProductTotal = (materials) => {
  return materials.reduce((sum, m) => sum + m.totalAmount, 0);
};

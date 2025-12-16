// Global payment store for demo purposes
export const paymentStore = new Map<string, any>();

export function addPayment(id: string, payment: any) {
  paymentStore.set(id, payment);
}

export function getPayment(id: string) {
  return paymentStore.get(id);
}

export function updatePayment(id: string, updates: any) {
  const payment = paymentStore.get(id);
  if (payment) {
    const updated = { ...payment, ...updates };
    paymentStore.set(id, updated);
    return updated;
  }
  return null;
}
export interface Booking {
  id?: number;
  fieldId: number;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  bookingDate: string;  // ISO string YYYY-MM-DD
  startHour: number;    // 0-23
}

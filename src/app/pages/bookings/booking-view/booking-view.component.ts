import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BookingService } from '../../../core/services/booking.service';
import { FieldService } from '../../../core/services/field.service';
import { Booking } from '../../../models/booking.model';
import { SportField } from '../../../models/field.model';

@Component({
  selector: 'app-booking-view',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './booking-view.component.html',
  styleUrls: ['./booking-view.component.css']
})
export class BookingViewComponent implements OnInit {
  selectedFieldId: number | '' = '';
  selectedDate = new Date().toISOString().split('T')[0];
  fields: SportField[] = [];
  bookings: Booking[] = [];
  loading = false;
  errorMsg = '';
  hasSearched = false;
  loggedInUser = localStorage.getItem('username') ?? '';

  allHours = Array.from({ length: 17 }, (_, i) => i + 6);

  get selectedField(): SportField | undefined {
    return this.fields.find(f => f.id === +this.selectedFieldId!);
  }

  constructor(
    private bookingService: BookingService,
    private fieldService: FieldService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.fieldService.getAll().subscribe({ next: (f) => (this.fields = f) });

    const qFieldId = this.route.snapshot.queryParamMap.get('fieldId');
    const qDate = this.route.snapshot.queryParamMap.get('date');
    if (qFieldId) this.selectedFieldId = +qFieldId;
    if (qDate) this.selectedDate = qDate;
    if (qFieldId && qDate) this.loadReservations();
  }

  loadReservations(): void {
    if (!this.selectedFieldId || !this.selectedDate) return;
    this.loading = true;
    this.errorMsg = '';
    this.hasSearched = true;
    this.bookingService.getReservations(+this.selectedFieldId, this.selectedDate).subscribe({
      next: (b) => { this.bookings = b; this.loading = false; },
      error: () => { this.errorMsg = 'Failed to load reservations.'; this.loading = false; }
    });
  }

  isBooked(hour: number): boolean {
    return this.bookings.some(b => +b.startHour === hour);
  }

  getBooking(hour: number): Booking | undefined {
    return this.bookings.find(b => +b.startHour === hour);
  }

  isMyBooking(hour: number): boolean {

    const booking = this.getBooking(hour);

    return booking?.clientName === this.loggedInUser;
  }

  isOtherBooking(hour: number): boolean {

    const booking = this.getBooking(hour);

    return !!booking &&
          booking.clientName !== this.loggedInUser;
  }

  isPast(hour: number): boolean {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    if (this.selectedDate > today) return false;
    if (this.selectedDate < today) return true;
    return hour <= now.getHours();
  }

  formatHour(h: number): string {
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${pad(h)}:00`;
  }

  minDate = new Date().toISOString().split('T')[0];

  maxDate = new Date(
    new Date().setDate(
      new Date().getDate() + 3
    )
  ).toISOString().split('T')[0];
}

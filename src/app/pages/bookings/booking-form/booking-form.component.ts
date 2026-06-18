import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FieldService } from '../../../core/services/field.service';
import { BookingService } from '../../../core/services/booking.service';
import { SportField } from '../../../models/field.model';
import { Booking } from '../../../models/booking.model';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './booking-form.component.html',
  styleUrls: ['./booking-form.component.css']
})
export class BookingFormComponent implements OnInit {
  booking: Partial<Booking> = {
    fieldId: undefined,
    clientName: '',
    clientPhone: '',
    clientEmail: '',
    bookingDate: '',
    startHour: undefined
  };

  fields: SportField[] = [];
  selectedField: SportField | null = null;
  loading = false;
  errorMsg = '';
  successMsg = '';
  weatherWarning = '';
  today = new Date().toISOString().split('T')[0];
  minDate = new Date().toISOString().split('T')[0];
  maxDate = new Date(
    new Date().setDate(new Date().getDate() + 3)
  ).toISOString().split('T')[0];

  hours = Array.from({ length: 17 }, (_, i) => {

    const hour = i + 6;

    return {
      value: hour,
      label: `${String(hour).padStart(2, '0')}:00 — ${String(hour + 1).padStart(2, '0')}:00`
    };
  });

  constructor(
    private fieldService: FieldService,
    private bookingService: BookingService,
    public authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.fieldService.getAll().subscribe({
      next: (data) => {
        this.fields = data;
        const preselected = this.route.snapshot.queryParamMap.get('fieldId');
        if (preselected) {
          this.booking.fieldId = +preselected;
          setTimeout(() => {
            this.onFieldChange();
          });
        }
      }
    });
    // Pre-fill with logged-in user email
    // this.booking.clientEmail = this.authService.getEmail();
  }

  onFieldChange(): void {
    this.selectedField = this.fields.find(f => f.id === +this.booking.fieldId!) ?? null;
    this.weatherWarning = '';
  }

  getFieldIcon(type: string): string {
    const icons: Record<string, string> = {
      Football: '⚽', Tennis: '🎾', Badminton: '🏸', Cricket: '🏏',
      'Pickle Ball': '🏓', Swimming: '🏊'
    };
    return icons[type] ?? '🏟️';
  }

  formatHour(h: number): string {
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${pad(h)}:00 – ${pad((h + 1) % 24)}:00`;
  }

  onSubmit(): void {
    const confirmed = confirm(
      'Are you sure you want to confirm this booking?'
    );

    if (!confirmed) {
      return;
    }
    this.loading = true;
    this.errorMsg = '';
    this.weatherWarning = '';
    const payload: Booking = {
      fieldId: +this.booking.fieldId!,
      clientName: this.booking.clientName!,
      clientPhone: this.booking.clientPhone!,
      clientEmail: this.booking.clientEmail!,
      bookingDate: this.booking.bookingDate!,
      startHour: +this.booking.startHour!
    };

    this.bookingService.createBooking(payload).subscribe({
      next: (saved) => {
        this.loading = false;
        this.successMsg = `✅ Booking confirmed! ID: ${saved.id}`;
        setTimeout(() => this.router.navigate(['/bookings/view'], {
          queryParams: { fieldId: saved.fieldId, date: saved.bookingDate }
        }), 1500);
      },
      error: (err) => {
        this.loading = false;
        if (
          err.status === 409 ||
          err.error?.includes('already booked')
        ) {
          this.errorMsg = '❌ This slot is already booked. Please choose a different time.';
        } else if (err.status === 422) {
          this.weatherWarning = 'Booking rejected: weather conditions are unsuitable for this outdoor field.';
        } else if (err.error) {
          this.errorMsg = err.error;
        }
        else {
          this.errorMsg = 'Booking failed. Please try again.';
        }
      }
    });
  }
}

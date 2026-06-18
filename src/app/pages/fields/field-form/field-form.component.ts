import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FieldService } from '../../../core/services/field.service';
import { SportField } from '../../../models/field.model';

@Component({
  selector: 'app-field-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './field-form.component.html',
  styleUrls: ['./field-form.component.css']
})
export class FieldFormComponent implements OnInit {
  field: SportField = { name: '', type: '', indoor: false, pricePerHour: 0 };
  isEdit = false;
  loading = false;
  errorMsg = '';
  successMsg = '';

  sportTypes = [
  'Football', 'Cricket', 'Badminton', 'Tennis', 'Pickle Ball', 'Swimming'
  ];

  constructor(
    private fieldService: FieldService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.fieldService.getById(+id).subscribe({
        next: (f) => (this.field = f),
        error: () => { this.errorMsg = 'Field not found.'; }
      });
    }
  }

  onSubmit(): void {
    this.loading = true;
    this.errorMsg = '';
    const op = this.isEdit
      ? this.fieldService.update(this.field.id!, this.field)
      : this.fieldService.create(this.field);

    op.subscribe({
      next: () => {
        this.loading = false;
        this.successMsg = this.isEdit ? 'Field updated!' : 'Field created!';
        setTimeout(() => this.router.navigate(['/fields']), 1000);
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = err.error?.message ?? 'Failed to save field.';
      }
    });
  }

  onSportTypeChange(): void {

    // Football → no weather restriction
    if (this.field.type === 'Football') {

      this.field.indoor = true;

    } else {

      this.field.indoor = false;
    }
  }
}

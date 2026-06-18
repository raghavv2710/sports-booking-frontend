import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink} from '@angular/router';
import { FieldService } from '../../../core/services/field.service';
import { AuthService } from '../../../core/services/auth.service';
import { SportField } from '../../../models/field.model';

@Component({
  selector: 'app-field-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './field-list.component.html',
  styleUrls: ['./field-list.component.css']
})
export class FieldListComponent implements OnInit {
  fields: SportField[] = [];
  loading = true;
  errorMsg = '';

  constructor(
    private fieldService: FieldService,
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadFields();
  }

  loadFields(): void {
    this.loading = true;
    this.fieldService.getAll().subscribe({
      next: (data) => { this.fields = data; this.loading = false; },
      error: () => { this.errorMsg = 'Failed to load fields.'; this.loading = false; }
    });
  }

  getFieldIcon(type: string): string {
    const icons: Record<string, string> = {
      Soccer: '⚽', Football: '🏈', Basketball: '🏀', Tennis: '🎾',
      Badminton: '🏸', Cricket: '🏏', Hockey: '🏑', Volleyball: '🏐',
    };
    return icons[type] ?? '🏟️';
  }

  bookField(field: SportField): void {
    this.router.navigate(['/bookings/new'], { queryParams: { fieldId: field.id } });
  }

  editField(field: SportField): void {
    this.router.navigate(['/fields/edit', field.id]);
  }

  deleteField(id: number): void {
    if (!confirm('Delete this field and all its bookings?')) return;
    this.fieldService.delete(id).subscribe({
      next: () => this.loadFields(),
      error: () => { this.errorMsg = 'Failed to delete field.'; }
    });
  }
}

import { Component, OnInit, ViewChild } from '@angular/core';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { IMedicine } from '../@core/commonModel';
import { MatIconModule } from '@angular/material/icon';
import { MedicineService } from '../@core/medicine-service';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';


@Component({
  selector: 'app-medicine-record',
  imports: [CommonModule, ReactiveFormsModule,
    MatTableModule, MatDatepickerModule, MatNativeDateModule,
    MatPaginatorModule,
    MatSortModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule
  ],
  templateUrl: './medicine-record.html',
  styleUrl: './medicine-record.scss',
})
export class MedicineRecord implements OnInit {
  medicineForm!: FormGroup;
  displayedColumns: string[] = [
    'id',
    'fullName',
    'notes',
    'expiryDate',
    'quantity',
    'price',
    'brand',
    //'actions'
  ];

  dataSource = new MatTableDataSource<IMedicine>();

  @ViewChild(MatPaginator)
  paginator!: MatPaginator;

  @ViewChild(MatSort)
  sort!: MatSort;

  constructor(private dataResource: MedicineService, private fb: FormBuilder) { }

  ngOnInit(): void {
    this.medicineForm =
      this.fb.group({
        fullName: ['', [Validators.required, Validators.minLength(3)]],
        notes: ['', Validators.required],
        expiryDate: ['', Validators.required],
        quantity: ['', [Validators.required, Validators.min(1)]],
        price: ['', [Validators.required, Validators.min(0)]],
        brand: ['', Validators.required]
      });
    this.InitialLoadAllMedicine();
  }
  // Intial Load All Medicine
  InitialLoadAllMedicine() {
    this.dataResource.GetAllMedicineMethod().subscribe({
      next: (result) => {
        this.dataSource.data = result ? [...result] : [];
      },
      error: (err) => {
        console.log("Error", err);
      }
    });
  }
  // From Submit Method Here
  submit() {
    if (this.medicineForm.invalid) {
      this.medicineForm
        .markAllAsTouched();
      return;
    }
    this.dataResource.NewNewMedicineMethod(this.medicineForm.value).subscribe({
      next: (result) => {
        if (result) {
          this.medicineForm.reset();
          this.medicineForm.markAsUntouched();
          this.medicineForm.markAsPristine();
          Object.keys(this.medicineForm.controls).forEach(key => {
            this.medicineForm.controls[key].setErrors(null);
          });
          this.InitialLoadAllMedicine();
          //alert('Medicine added successfully!');
        }
      },
      error: (err) => {
        console.log("Error", err);
      }
    });
  }

  // onEdit(element: any): void {
  //   console.log('Edit clicked:', element);
  // }

  // onDelete(element: any): void {
  //   const confirmDelete =
  //     confirm('Are you sure you want to delete this item?');
  // }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  getRowClass(row: any): string {
    const today = new Date();
    const expiryDate = new Date(row.expiryDate);
    const diffTime = expiryDate.getTime() - today.getTime();
    const diffDays =
      Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays <= 30) {
      return 'expiry-warning';
    }
    if (row.quantity < 10) {
      return 'low-stock';
    }
    return '';
  }

}

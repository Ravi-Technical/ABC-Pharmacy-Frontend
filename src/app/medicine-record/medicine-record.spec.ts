import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicineRecord } from './medicine-record';

describe('MedicineRecord', () => {
  let component: MedicineRecord;
  let fixture: ComponentFixture<MedicineRecord>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicineRecord]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicineRecord);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

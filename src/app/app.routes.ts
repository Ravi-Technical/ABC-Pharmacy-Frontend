import { Routes } from '@angular/router';
import { MedicineRecord } from './medicine-record/medicine-record';

export const routes: Routes = [
    {path:'', component:MedicineRecord},
    {path:'**', redirectTo:'', pathMatch:"full"}
];

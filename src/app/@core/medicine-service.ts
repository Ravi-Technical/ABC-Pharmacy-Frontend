import { HttpClient } from '@angular/common/http';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Observable } from 'rxjs';
import { IMedicine } from './commonModel';

@Injectable({
  providedIn: 'root',
})
export class MedicineService {

  API_URL = 'https://localhost:7124/api/';

  constructor(private http: HttpClient) { }

  GetAllMedicineMethod(): Observable<IMedicine[]> {
    return this.http.get<IMedicine[]>(`${this.API_URL}ABCMedicine/GetAllMedicine`);
  }

  NewNewMedicineMethod(data: IMedicine): Observable<IMedicine> {
    return this.http.post<IMedicine>(`${this.API_URL}ABCMedicine/CreateNewMedicine`, data);
  }


}

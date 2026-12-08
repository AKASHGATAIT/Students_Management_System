import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface RegisterRequest {
  username: string;
  email: string;
  mobileNumber: string;
  password: string;
}

export interface RegisterResponse {
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class AddNewUserService {

  constructor(private http: HttpClient) { }

  addNewStudent(data: RegisterRequest): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>('/api/Auth/register',data);
  }
}


import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { Student } from '../../shared/models/student';

@Injectable({
    providedIn: 'root'
})
export class StudentService {
    private apiUrl = '/api/Students';

    constructor(private http: HttpClient) { }

    getStudents(): Observable<Student[]> {
        return this.http.get<Student[]>(this.apiUrl);
    }

    getStudentById(id: number): Observable<Student> {
        return this.http.get<Student>(`${this.apiUrl}/${id}`);
    }

    getMyProfile(): Observable<Student> {
        const token = sessionStorage.getItem('token');
        if (!token) {
            return throwError(() => new Error('JWT token not found. Please login again.'));
        }
        const headers = new HttpHeaders({Authorization: `Bearer ${token}`});
        return this.http.get<Student>(`${this.apiUrl}/me`,{ headers });
    }

    updateMyProfile(data: any): Observable<any> {
        const token = sessionStorage.getItem('token');
        const headers = new HttpHeaders({Authorization: `Bearer ${token}`});
        return this.http.put<any>(`${this.apiUrl}/me`,data,{ headers });
    }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class UserService {
  private apiUrl = 'http://localhost:3000/api/users';

  constructor(private http: HttpClient) {}

  getUsers() { return this.http.get<any[]>(this.apiUrl); }
  createUser(data: any) { return this.http.post(this.apiUrl, data); }
  updateUser(id: string, data: any) { return this.http.put(`${this.apiUrl}/${id}`, data); }
  deleteUser(id: string) { return this.http.delete(`${this.apiUrl}/${id}`); }
  downloadPdf(id: string) { return this.http.get(`${this.apiUrl}/${id}/pdf`, { responseType: 'blob' }); }
  predictAge(name: string) { return this.http.get<any>(`https://api.agify.io/?name=${name}`); }
}
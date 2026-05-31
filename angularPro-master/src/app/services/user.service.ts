import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})

export class UserService {
  guardarUsuario(usuario: User) {
    throw new Error('Method not implemented.');
  }

  private apiUrl =
    'http://localhost:8080/api/users';

  constructor(
    private http: HttpClient
  ) {}

  listarUsuarios(): Observable<User[]> {

    return this.http.get<User[]>(
      `${this.apiUrl}/listarUsuarios`
    );

  }

  registrarUsuario(
    user: User
  ): Observable<User> {

    return this.http.post<User>(
      `${this.apiUrl}/registrarUsuario`,
      user
    );

  }

  eliminarUsuario(id: number) {

    return this.http.delete(
      `${this.apiUrl}/eliminarUsuario/${id}`
    );

  }

  editarUsuario(id: number, usuario: any) {

  return this.http.put(

    `${this.apiUrl}/editarUsuario/${id}`,

    usuario

  );

}

}
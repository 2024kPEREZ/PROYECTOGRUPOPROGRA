import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Paciente } from '../models/paciente';

@Injectable({
  providedIn: 'root'
})
export class PacienteService {

  // totalPacientes() {
  //throw new Error('Method not implemented.');
  // }

  private apiUrl =
    'http://localhost:8080/api/pacientes';

  constructor(
    private http: HttpClient
  ) { }

  listarPacientes():
    Observable<Paciente[]> {

    return this.http.get<Paciente[]>(
      `${this.apiUrl}/listarPacientes`
    );

  }

  registrarPaciente(
    paciente: Paciente
  ): Observable<Paciente> {

    return this.http.post<Paciente>(
      `${this.apiUrl}/registrarPaciente`,
      paciente
    );

  }

  eliminarPaciente(id: number) {

    return this.http.delete(
      `${this.apiUrl}/eliminarPaciente/${id}`
    );

  }

  editarPaciente(id: number, paciente: Paciente) {
    return this.http.put(
      `${this.apiUrl}/editarPaciente/${id}`,
      paciente
    );
  }

  totalPacientes(): Observable<number> {

    return this.http.get<number>(
      `${this.apiUrl}/totalPacientes`
    );

  }

  obtenerMiPaciente() {

    return this.http.get<Paciente>(

      `${this.apiUrl}/miPaciente`

    );

  }


}



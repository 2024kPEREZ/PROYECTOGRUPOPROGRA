import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-registrar-paciente',
  standalone: true,
  templateUrl: './registrar-paciente.component.html',
  styleUrls: ['./registrar-paciente.component.css'],
  imports: [ReactiveFormsModule,HttpClientModule, CommonModule]
})

export class RegistrarPacienteComponent {
  pacienteForm: FormGroup;
  loading = false;
  submitSuccess = false;
  errorMessage = '';

  //constructor 
  constructor(private fb: FormBuilder,private http: HttpClient) {
    this.pacienteForm = this.fb.group({
      nombre: ['', Validators.required],
      fecha: ['', Validators.required],
      direccion: ['', Validators.required],
      telefono: ['', Validators.required],
      seguro: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.pacienteForm.valid) {
      console.log(this.pacienteForm.value);
      // Aquí puedes enviar los datos a un servicio o API
      const fecha = this.pacienteForm.get('fecha')?.value;
      const nombre = this.pacienteForm.get('nombre')?.value;
      console.log('Fecha registrada ', fecha);
      console.log('nombre registrada ', nombre);
      console.log('felices vacas...');

      this.loading = true;
      this.errorMessage = '';
      this.submitSuccess = false;

      const PacienteData = {
        nombre: this.pacienteForm.value.nombre,
        fecha: this.pacienteForm.value.fecha,
        direccion: this.pacienteForm.value.direccion,
        telefono: this.pacienteForm.value.telefono,
        seguro: this.pacienteForm.value.seguro
      };

      this.http.post('http://localhost:8080/api/pacientes/registrarPaciente', PacienteData)
      .pipe(
        catchError(error => {
          this.loading = false;
          this.errorMessage = 'Error al registrar paciente. Por favor intenta nuevamente.';
          return throwError(error);
        })
      )
      .subscribe({
        next: () => {
          this.loading = false;
          this.submitSuccess = true;
          this.pacienteForm.reset();
          setTimeout(() => this.submitSuccess = false, 3000);
        },
        error: () => {
          this.loading = false;
        }
      });

    } else {
      console.log('Formulario no válido');
    }
  }
}

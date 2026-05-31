import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Paciente } from '../models/paciente';
import { RouterLink } from '@angular/router';

import { PacienteService }from '../services/paciente.service';


@Component({
  selector: 'app-pacientes',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],

  templateUrl: './pacientes.component.html',
  styleUrls: ['./pacientes.component.css']
})

export class PacientesComponent
implements OnInit {

  pacientes: Paciente[] = [];
  paciente: Paciente = {

    idPaciente: 0,
    nombre: '',
    fechaNacimiento: '',
    direccion: '',
    telefono: '',
    seguroMedico: ''

  };
  modoEdicion: boolean | undefined;

  constructor(
    private pacienteService: PacienteService
  ) {}

  ngOnInit(): void {

    this.listarPacientes();

  }

  // LISTAR PACIENTES
  listarPacientes() {

    this.pacienteService
      .listarPacientes()
      .subscribe({

        next: (data) => {

          this.pacientes = data;

        },

        error: (err) => {

          console.error(err);

        }

      });

  }

  // REGISTRAR PACIENTE
  guardarPaciente() {

  // EDITAR
  if (this.modoEdicion &&
      this.paciente.idPaciente) {

    this.pacienteService
      .editarPaciente(
        this.paciente.idPaciente,
        this.paciente
      )
      .subscribe({

        next: () => {

          alert('Paciente actualizado');

          this.listarPacientes();

          this.limpiarFormulario();

          this.modoEdicion = false;

        },

        error: (err) => {

          console.error(err);

        }

      });

  }

  // GUARDAR NUEVO
  else {

    this.pacienteService
      .registrarPaciente(this.paciente)
      .subscribe({

        next: () => {

          alert('Paciente registrado');

          this.listarPacientes();

          this.limpiarFormulario();

        },

        error: (err) => {

          console.error(err);

        }

      });

  }

}

  // ELIMINAR PACIENTE
  eliminarPaciente(id: number) {

    this.pacienteService
      .eliminarPaciente(id)
      .subscribe({

        next: () => {

          alert('Paciente eliminado');

          this.listarPacientes();

        },

        error: (err) => {

          console.error(err);

        }

      });

  }

  // LIMPIAR FORMULARIO
 limpiarFormulario() {

  this.paciente = {

    idPaciente: 0,
    nombre: '',
    fechaNacimiento: '',
    direccion: '',
    telefono: '',
    seguroMedico: ''

  };

  this.modoEdicion = false;

}
   // EDITAR PACIENTE
  editarPaciente(paciente: Paciente) {

    this.paciente = { ...paciente };  
    this.modoEdicion = true;

  }

}
import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Cita } from '../models/cita';
import { CitaService } from '../services/cita.service';
import { Paciente } from '../models/paciente';
import { Doctor } from '../models/doctor';

import { PacienteService } from '../services/paciente.service';
import { DoctorService } from '../services/doctor.service';


@Component({

  selector: 'app-citas',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],

  providers: [CitaService],

  templateUrl: './citas.component.html',
  styleUrls: ['./citas.component.css']

})

export class CitasComponent
  implements OnInit {

  citas: Cita[] = [];
  pacientes: Paciente[] = [];
  doctores: Doctor[] = [];
  cita: Cita = {

    paciente: { idPaciente: 0 },
    doctor: { idDoctor: 0 },
    fechaCita: '',
    horaCita: '',
    estado: '',
    observacion: ''
  };
  modoEdicion = false;

  constructor(

    private citaService: CitaService,
    private pacienteService: PacienteService,
    private doctorService: DoctorService

  ) { }

  ngOnInit(): void {

    this.listarCitas();
    this.listarPacientes();
    this.listarDoctores();
    this.verificarPaciente();

  }


  listarCitas() {

    this.citaService
      .listarCitas()
      .subscribe({

        next: (data) => {

          this.citas = data;

        }

      });

  }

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

  listarDoctores() {

    this.doctorService
      .listarDoctores()
      .subscribe({

        next: (data) => {

          this.doctores = data;

        },

        error: (err) => {

          console.error(err);

        }

      });

  }


  guardarCita() {

    // EDITAR
    if (
      this.modoEdicion &&
      this.cita.idCita
    ) {

      this.citaService
        .editarCita(
          this.cita.idCita,
          this.cita
        )
        .subscribe({

          next: () => {

            alert('Cita actualizada');

            this.listarCitas();

            this.limpiarFormulario();

          }

        });

    }

    // NUEVA
    else {

      this.citaService
        .registrarCita(this.cita)
        .subscribe({

          next: () => {

            alert('Cita registrada');

            this.listarCitas();

            this.limpiarFormulario();

          }

        });

    }

  }

  eliminarCita(id: number) {

    this.citaService
      .eliminarCita(id)
      .subscribe({

        next: () => {

          alert('Cita eliminada');

          this.listarCitas();

        }

      });

  }

  editarCita(cita: Cita) {

    this.cita = {
      ...cita
    };

    this.modoEdicion = true;

  }

  limpiarFormulario() {

    this.cita = {


      paciente: {
        idPaciente: 0
      },

      doctor: {
        idDoctor: 0
      },

      fechaCita: '',

      horaCita: '',

      estado: '',

      observacion: ''

    };

    this.modoEdicion = false;

  }

  pacienteNuevo: Paciente = {

    idPaciente: 0,
    nombre: '',
    fechaNacimiento: '',
    direccion: '',
    telefono: '',
    seguroMedico: '',
    email: ''

  };

mostrarFormularioPaciente = false;

verificarPaciente() {

  const role =
    localStorage.getItem('role');

  // SOLO PACIENTE
  if (role === 'PACIENTE') {

    this.pacienteService
      .obtenerMiPaciente()
      .subscribe({

        next: (data) => {

          // YA EXISTE
          if (data) {

            this.mostrarFormularioPaciente = false;

          }

        },

        error: () => {

          // NO EXISTE
          this.mostrarFormularioPaciente = true;

        }

      });

  }

}

guardarDatosPaciente() {

  this.pacienteService
    .registrarPaciente(
      this.pacienteNuevo
    )
    .subscribe({

      next: () => {

        alert(
          'Datos completados'
        );

        this.mostrarFormularioPaciente = false;

      }

    });

}


}
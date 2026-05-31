import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Doctor } from '../models/doctor';
import { DoctorService }from '../services/doctor.service';

@Component({

  selector: 'app-doctores',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],

  templateUrl: './doctores.component.html',

  styleUrls: ['./doctores.component.css']

})

export class DoctoresComponent
implements OnInit {

  doctores: Doctor[] = [];

  doctor: Doctor = {

    idDoctor: undefined,

    colegiado: '',

    nombreDoctor: '',

    especialidad: '',

    fechaRegistro: '',

    direccion: '',

    centroHospitalario: '',

    edad: '',

    observacion: ''

  };

  modoEdicion = false;

  constructor(
    private doctorService: DoctorService
  ) {}

  ngOnInit(): void {

    this.listarDoctores();

  }

  // LISTAR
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

  // GUARDAR Y EDITAR
  guardarDoctor() {

    // EDITAR
    if (
      this.modoEdicion &&
      this.doctor.idDoctor
    ) {

      this.doctorService
        .editarDoctor(
          this.doctor.idDoctor,
          this.doctor
        )
        .subscribe({

          next: () => {

            alert('Doctor actualizado');

            this.listarDoctores();

            this.limpiarFormulario();

          },

          error: (err) => {

            console.error(err);

          }

        });

    }

    // GUARDAR NUEVO
    else {

      this.doctorService
        .registrarDoctor(this.doctor)
        .subscribe({

          next: () => {

            alert('Doctor registrado');

            this.listarDoctores();

            this.limpiarFormulario();

          },

          error: (err) => {

            console.error(err);

          }

        });

    }

  }

  // ELIMINAR
  eliminarDoctor(id: number) {

    this.doctorService
      .eliminarDoctor(id)
      .subscribe({

        next: () => {

          alert('Doctor eliminado');

          this.listarDoctores();

        },

        error: (err) => {

          console.error(err);

        }

      });

  }

  // EDITAR
  editarDoctor(doctor: Doctor) {

    this.doctor = { ...doctor };

    this.modoEdicion = true;

  }

  // LIMPIAR
  limpiarFormulario() {

    this.doctor = {

      idDoctor: undefined,

      colegiado: '',

      nombreDoctor: '',

      especialidad: '',

      fechaRegistro: '',

      direccion: '',

      centroHospitalario: '',

      edad: '',

      observacion: ''

    };

    this.modoEdicion = false;

  }

}
package com.demo.persistencia.demopersistencia.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.persistencia.demopersistencia.dto.DoctorDto;
import com.demo.persistencia.demopersistencia.entidades.Doctor;
import com.demo.persistencia.demopersistencia.services.DoctorServicio;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;

@RestController
@RequestMapping("/api/doctores")

public class DoctorController {

    @Autowired
    private DoctorServicio servicioDoctor;

    @CrossOrigin(origins = "*")
    @GetMapping("/listarDoctores")
    public List<Doctor> listarrDoctores() {
        return servicioDoctor.listarDoctores();
    }

    @PostMapping("/registrarDoctor")
    public Doctor registrarDoctor(@RequestBody DoctorDto doctorJson) {

        Doctor doctor = new Doctor();

        doctor.setColegiado(doctorJson.getColegiado());
        doctor.setNombreDoctor(doctorJson.getNombreDoctor());
        doctor.setEspecialidad(doctorJson.getEspecialidad());
        doctor.setFechaRegistro(doctorJson.getFechaRegistro());
        doctor.setDireccion(doctorJson.getDireccion());
        doctor.setCentroHospitalario(doctorJson.getCentroHospitalario());
        doctor.setEdad(doctorJson.getEdad());
        doctor.setObservacion(doctorJson.getObservacion());

        System.out.println("valor a persistir " + doctor.toString());

        return servicioDoctor.guardarDoctor(doctor);

    }

    @DeleteMapping("/eliminarDoctor/{id}")
    public void eliminarDoctor(@PathVariable Long id) {
        servicioDoctor.eliminarDoctor(id);
    }

    @PutMapping("/editarDoctor/{id}")
    public Doctor editarDoctor(@PathVariable Long id, @RequestBody DoctorDto doctorJson) {
        Doctor doctor = servicioDoctor.buscarDoctor(id);
        if (doctor != null) {
            doctor.setColegiado(doctorJson.getColegiado());
            doctor.setNombreDoctor(doctorJson.getNombreDoctor()); 
            doctor.setEspecialidad(doctorJson.getEspecialidad());
            doctor.setFechaRegistro(doctorJson.getFechaRegistro());
            doctor.setDireccion(doctorJson.getDireccion());
            doctor.setCentroHospitalario(doctorJson.getCentroHospitalario());
            doctor.setEdad(doctorJson.getEdad());
            doctor.setObservacion(doctorJson.getObservacion());
            return servicioDoctor.guardarDoctor(doctor);
        }
        return null;
    }

    
@GetMapping("/totalDoctores")
public Long totalDoctores() {

    return servicioDoctor.contarDoctores();

}

}

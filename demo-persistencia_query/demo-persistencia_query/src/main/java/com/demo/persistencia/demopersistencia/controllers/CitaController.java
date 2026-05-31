package com.demo.persistencia.demopersistencia.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.*;

import com.demo.persistencia.demopersistencia.entidades.Cita;

import com.demo.persistencia.demopersistencia.services.CitaServicio;


@RestController
@RequestMapping("/api/citas")

@CrossOrigin(origins = "*")



public class CitaController {

    @Autowired
    private CitaServicio citaServicio;

     // LISTAR
    @GetMapping("/listarCitas")
    public List<Cita> listarCitas() {

        return citaServicio.listarCitas();

    }

        // REGISTRAR
    @PostMapping("/registrarCita")
    public Cita registrarCita(
            @RequestBody Cita cita
    ) {

        return citaServicio.guardarCita(cita);
    }

   
    @DeleteMapping("/eliminarCita/{id}")
    public void eliminarCita(
            @PathVariable Long id
    ) {

        citaServicio.eliminarCita(id);

    }  
 
   @PutMapping("/editarCita/{id}")
public Cita editarCita(

        @PathVariable Long id,

        @RequestBody Cita citaActualizada

) {

    citaActualizada.setIdCita(id);

    return citaServicio.guardarCita(citaActualizada);

}


@GetMapping("/totalCitas")
public Long totalCitas() {
    
    return citaServicio.contarCitas();

}

}

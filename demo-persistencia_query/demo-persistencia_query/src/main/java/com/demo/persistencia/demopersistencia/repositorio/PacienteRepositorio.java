package com.demo.persistencia.demopersistencia.repositorio;

import org.springframework.data.repository.CrudRepository;

import com.demo.persistencia.demopersistencia.entidades.Paciente;

public interface PacienteRepositorio extends CrudRepository<Paciente, Long> {
Paciente findByEmail(String email);

}

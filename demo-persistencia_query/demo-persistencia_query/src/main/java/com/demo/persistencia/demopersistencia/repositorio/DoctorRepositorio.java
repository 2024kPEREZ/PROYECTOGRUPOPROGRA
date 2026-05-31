package com.demo.persistencia.demopersistencia.repositorio;

import org.springframework.data.repository.CrudRepository;

import com.demo.persistencia.demopersistencia.entidades.Doctor;

public interface DoctorRepositorio  extends CrudRepository<Doctor, Long> {

}

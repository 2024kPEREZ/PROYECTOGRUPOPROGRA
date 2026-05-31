package com.demo.persistencia.demopersistencia.controllers;


import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.persistencia.demopersistencia.entidades.User;
import com.demo.persistencia.demopersistencia.repositorio.UserRepositoy;
import com.demo.persistencia.demopersistencia.security.JWTUtil;
import org.springframework.web.bind.annotation.CrossOrigin;

import com.demo.persistencia.demopersistencia.entidades.Paciente;
import com.demo.persistencia.demopersistencia.repositorio.PacienteRepositorio;

@RestController
@RequestMapping("/auth")

@CrossOrigin(origins = "*")

public class AuthController {
   
@Autowired
private UserRepositoy userRepository;
        
@Autowired
private PacienteRepositorio pacienteRepositorio;

@PostMapping("/register")
public ResponseEntity<?> register(
        @RequestBody User user
) {

    User existingUser =
            userRepository.findByEmail(
                    user.getEmail()
            );

    if (existingUser != null) {

        return ResponseEntity
                .badRequest()
                .body("El usuario ya existe");

    }

    // ROLE POR DEFECTO
    user.setRole("PACIENTE");

    // GUARDAR USER
    userRepository.save(user);

    // CREAR PACIENTE AUTOMÁTICO
    Paciente paciente =
            new Paciente();

    paciente.setNombre(
            user.getNombre()
    );

    paciente.setEmail(
            user.getEmail()
    );

    paciente.setDireccion("");

    paciente.setTelefono("");

    paciente.setSeguroMedico("");

    pacienteRepositorio.save(paciente);

    return ResponseEntity.ok(

            Map.of(

                    "message",

                    "Usuario registrado"

            )

    );

}
@PostMapping("/login")
public ResponseEntity<?> login(
        @RequestBody User user
) {

    User existingUser =
            userRepository.findByEmail(user.getEmail());

    if (

            existingUser == null ||

            !existingUser.getPassword()
                    .equals(user.getPassword())

    ) {

        return ResponseEntity
                .status(401)
                .body(

                        Map.of(

                                "error",

                                "Credenciales incorrectas"

                        )

                );

    }

    String token =
            JWTUtil.generarToken(

                    existingUser.getEmail(),

                    existingUser.getRole()

            );

    return ResponseEntity.ok(

            Map.of(

                    "token", token,

                    "role", existingUser.getRole(),

                    "email", existingUser.getEmail(),

                    "nombre", existingUser.getNombre()

            )

    );

}

}




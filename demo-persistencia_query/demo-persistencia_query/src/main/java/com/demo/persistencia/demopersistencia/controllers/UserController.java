package com.demo.persistencia.demopersistencia.controllers;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.demo.persistencia.demopersistencia.entidades.User;
import com.demo.persistencia.demopersistencia.repositorio.UserRepositoy;

@RestController
@RequestMapping("/api/users")

@CrossOrigin(origins = "*")

public class UserController {

    @Autowired
    private UserRepositoy userRepository;

    // LISTAR USUARIOS
    @GetMapping("/listarUsuarios")
    public List<User> listarUsuarios() {

        return userRepository.findAll();

    }

    // REGISTRAR USUARIO
    @PostMapping("/registrarUsuario")
    public User registrarUsuario(
            @RequestBody User user
    ) {

        return userRepository.save(user);

    }

    // ELIMINAR USUARIO
    @DeleteMapping("/eliminarUsuario/{id}")
    public void eliminarUsuario(
            @PathVariable Long id
    ) {

        userRepository.deleteById(id);

    }

@PutMapping("/editarUsuario/{id}")
public User editarUsuario(

        @PathVariable Long id,

        @RequestBody User usuarioActualizado

) {

    User usuario =
            userRepository.findById(id)
            .orElseThrow();

    usuario.setNombre(
            usuarioActualizado.getNombre()
    );

    usuario.setEmail(
            usuarioActualizado.getEmail()
    );

    usuario.setPassword(
            usuarioActualizado.getPassword()
    );

    usuario.setRole(
            usuarioActualizado.getRole()
    );

    return userRepository.save(usuario);

}


}
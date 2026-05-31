package com.demo.persistencia.demopersistencia.controllers;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;


@RestController
public class SaludarPersonalizado {

    @RequestMapping("Hola")
    public String saludar(@RequestParam(value="nombre", defaultValue = "que tal") String nombre ) {

        return "hola " + nombre + "||";
    }
    

}

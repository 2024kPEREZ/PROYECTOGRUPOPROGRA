package com.demo.persistencia.demopersistencia.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.http.HttpMethod;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;

import org.springframework.security.config.annotation.web.configuration
        .EnableWebSecurity;

import org.springframework.security.web.SecurityFilterChain;

import org.springframework.security.web.authentication
        .UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class WebSecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(
            HttpSecurity http
    ) throws Exception {

        http

            .csrf(csrf -> csrf.disable())

            .cors(cors -> {})

            .authorizeHttpRequests(auth -> auth

                // LOGIN Y REGISTER
                .requestMatchers(

                        "/auth/login",

                        "/auth/register"

                ).permitAll()

                // =========================
                // PACIENTES
                // =========================

                // VER PACIENTES
                .requestMatchers(

                        HttpMethod.GET,

                        "/api/pacientes/**"

                ).hasAnyRole(

                        "ADMIN",

                        "DOCTOR"

                )

                // REGISTRAR PACIENTE
                .requestMatchers(

                        HttpMethod.POST,

                        "/api/pacientes/**"

                ).hasRole("ADMIN")

                // EDITAR PACIENTE
                .requestMatchers(

                        HttpMethod.PUT,

                        "/api/pacientes/**"

                ).hasRole("ADMIN")

                // ELIMINAR PACIENTE
                .requestMatchers(

                        HttpMethod.DELETE,

                        "/api/pacientes/**"

                ).hasRole("ADMIN")

                // =========================
                // DOCTORES
                // =========================

                // VER DOCTORES
                .requestMatchers(

                        HttpMethod.GET,

                        "/api/doctores/**"

                ).hasAnyRole(

                        "ADMIN",

                        "DOCTOR"

                )

                // REGISTRAR DOCTOR
                .requestMatchers(

                        HttpMethod.POST,

                        "/api/doctores/**"

                ).hasRole("ADMIN")

                // EDITAR DOCTOR
                .requestMatchers(

                        HttpMethod.PUT,

                        "/api/doctores/**"

                ).hasRole("ADMIN")

                // ELIMINAR DOCTOR
                .requestMatchers(

                        HttpMethod.DELETE,

                        "/api/doctores/**"

                ).hasRole("ADMIN")

                // =========================
                // CITAS
                // =========================

                // VER CITAS
                .requestMatchers(

                        HttpMethod.GET,

                        "/api/citas/**"

                ).hasAnyRole(

                        "ADMIN",

                        "DOCTOR"

                )

                // GUARDAR CITAS
                .requestMatchers(

                        HttpMethod.POST,

                        "/api/citas/**"

                ).hasAnyRole(

                        "ADMIN",

                        "DOCTOR"

                )

                // EDITAR CITAS
                .requestMatchers(

                        HttpMethod.PUT,

                        "/api/citas/**"

                ).hasAnyRole(

                        "ADMIN",

                        "DOCTOR"

                )

                // ELIMINAR CITAS
                .requestMatchers(

                        HttpMethod.DELETE,

                        "/api/citas/**"

                ).hasRole("ADMIN")

                // TODO LO DEMÁS
                .anyRequest()
                .authenticated()

            )

            .addFilterBefore(

                    new JWTAuthorizationFilter(),

                    UsernamePasswordAuthenticationFilter.class

            );

        return http.build();

    }

}
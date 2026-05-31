package com.demo.persistencia.demopersistencia.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class ClienteProductoByFacturaDto {

private Long numeroFactura;
//private Long facturaId;
private LocalDate fechaFactura;
private BigDecimal total;
private String nombreCliente;
private String nit;
private String direccion;
private String nombreProducto;
private BigDecimal precioProducto;

}

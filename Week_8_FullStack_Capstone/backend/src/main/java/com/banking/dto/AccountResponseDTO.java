package com.banking.dto;

public record AccountResponseDTO(
    Long id,
    String customerName,
    Double balance
) {}

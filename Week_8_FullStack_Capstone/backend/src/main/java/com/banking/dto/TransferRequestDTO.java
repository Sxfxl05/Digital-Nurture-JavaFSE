package com.banking.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record TransferRequestDTO(
    @NotNull(message = "Source account ID is required")
    Long fromId,

    @NotNull(message = "Destination account ID is required")
    Long toId,

    @NotNull(message = "Amount is required")
    @Positive(message = "Transfer amount must be greater than zero")
    Double amount
) {}
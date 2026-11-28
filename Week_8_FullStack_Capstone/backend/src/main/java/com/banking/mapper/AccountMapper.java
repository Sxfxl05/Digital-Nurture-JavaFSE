package com.banking.mapper;

import com.banking.dto.AccountResponseDTO;
import com.banking.model.Account;
import org.springframework.stereotype.Component;

@Component
public class AccountMapper {
    public AccountResponseDTO toResponseDTO(Account account) {
        return new AccountResponseDTO(
            account.getId(),
            account.getCustomerName(),
            account.getBalance()
        );
    }
}

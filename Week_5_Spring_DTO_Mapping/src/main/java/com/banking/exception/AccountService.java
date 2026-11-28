package com.banking.service;

import com.banking.dto.AccountResponseDTO;
import com.banking.dto.TransferRequestDTO;
import com.banking.exception.InsufficientBalanceException;
import com.banking.exception.ResourceNotFoundException;
import com.banking.mapper.AccountMapper;
import com.banking.model.Account;
import com.banking.repository.AccountRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AccountService {

    private final AccountRepository repository;
    private final AccountMapper mapper;

    public AccountService(AccountRepository repository, AccountMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    public List<AccountResponseDTO> getAllAccounts() {
        return repository.findAll().stream()
                .map(mapper::toResponseDTO)
                .toList();
    }

    @Transactional
    public String transferFunds(TransferRequestDTO request) {
        Account source = repository.findById(request.fromId())
                .orElseThrow(() -> new ResourceNotFoundException("Source account " + request.fromId() + " not found"));

        Account target = repository.findById(request.toId())
                .orElseThrow(() -> new ResourceNotFoundException("Destination account " + request.toId() + " not found"));

        if (source.getBalance() < request.amount()) {
            throw new InsufficientBalanceException("Insufficient balance in account " + request.fromId());
        }

        source.setBalance(source.getBalance() - request.amount());
        target.setBalance(target.getBalance() + request.amount());

        repository.save(source);
        repository.save(target);

        return String.format("Transferred %.2f from %s to %s", request.amount(), source.getCustomerName(), target.getCustomerName());
    }
}

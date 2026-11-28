package com.banking.service;

import com.banking.dto.AccountResponseDTO;
import com.banking.dto.TransferRequestDTO;
import com.banking.exception.InsufficientBalanceException;
import com.banking.exception.ResourceNotFoundException;
import com.banking.model.Account;
import com.banking.model.Transaction;
import com.banking.repository.AccountRepository;
import com.banking.repository.TransactionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AccountService {

    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;

    public AccountService(AccountRepository accountRepository, TransactionRepository transactionRepository) {
        this.accountRepository = accountRepository;
        this.transactionRepository = transactionRepository;
    }

    public List<AccountResponseDTO> getAllAccounts() {
        return accountRepository.findAll().stream()
                .map(acc -> new AccountResponseDTO(acc.getId(), acc.getCustomerName(), acc.getBalance()))
                .toList();
    }

    public List<Transaction> getTransactionHistory() {
        return transactionRepository.findAllByOrderByTimestampDesc();
    }

    @Transactional
    public String transferFunds(TransferRequestDTO request) {
        Account source = accountRepository.findById(request.fromId())
                .orElseThrow(() -> new ResourceNotFoundException("Source account not found: " + request.fromId()));
        Account target = accountRepository.findById(request.toId())
                .orElseThrow(() -> new ResourceNotFoundException("Destination account not found: " + request.toId()));

        if (source.getBalance() < request.amount()) {
            throw new InsufficientBalanceException("Insufficient balance in account " + source.getId());
        }

        source.setBalance(source.getBalance() - request.amount());
        target.setBalance(target.getBalance() + request.amount());

        accountRepository.save(source);
        accountRepository.save(target);

        String summary = String.format("Transferred %.2f from %s to %s",
                request.amount(), source.getCustomerName(), target.getCustomerName());
        transactionRepository.save(new Transaction(source.getId(), target.getId(), request.amount(), summary));

        return summary;
    }
}
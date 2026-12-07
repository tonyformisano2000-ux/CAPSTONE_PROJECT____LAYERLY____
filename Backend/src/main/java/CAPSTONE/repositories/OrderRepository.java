package CAPSTONE.repositories;

import CAPSTONE.entities.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    // dal piu' recente: la Purchase History mostra in cima l'ultimo acquisto
    List<Order> findByCustomerIdOrderByCreatedAtDesc(Long customerId);
}
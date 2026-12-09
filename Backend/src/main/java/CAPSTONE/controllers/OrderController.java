package CAPSTONE.controllers;

import CAPSTONE.dto.OrderResponseDTO;
import CAPSTONE.entities.User;
import CAPSTONE.services.OrderService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @GetMapping("/me")
    public List<OrderResponseDTO> getMyOrders(@AuthenticationPrincipal User currentUser) {
        return orderService.getMyOrders(currentUser);
    }

    @PostMapping
    // @Valid: lista vuota o assente -> 400 dal GlobalExceptionHandler, invece di un
    // ordine da 0 euro (lista vuota) o di una NullPointerException (500, lista assente)
    public OrderResponseDTO createOrder(@AuthenticationPrincipal User currentUser,
                                        @Valid @RequestBody CreateOrderRequest request) {
        return orderService.createOrder(currentUser, request.getDesignIds());
    }

    public static class CreateOrderRequest {
        // @NotEmpty copre sia null sia []; @NotNull sugli elementi evita [null]
        @NotEmpty(message = "Your cart is empty: add at least one design before paying")
        // messaggio esplicito: quello predefinito segue la lingua del server ("non deve essere null")
        private List<@NotNull(message = "The cart contains an invalid design") Long> designIds;

        public List<Long> getDesignIds() {
            return designIds;
        }

        public void setDesignIds(List<Long> designIds) {
            this.designIds = designIds;
        }
    }
}

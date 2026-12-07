package CAPSTONE.controllers;

import CAPSTONE.dto.OrderResponseDTO;
import CAPSTONE.entities.User;
import CAPSTONE.services.OrderService;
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
    public OrderResponseDTO createOrder(@AuthenticationPrincipal User currentUser,
                                        @RequestBody CreateOrderRequest request) {
        return orderService.createOrder(currentUser, request.getDesignIds());
    }

    public static class CreateOrderRequest {
        private List<Long> designIds;

        public List<Long> getDesignIds() {
            return designIds;
        }

        public void setDesignIds(List<Long> designIds) {
            this.designIds = designIds;
        }
    }
}

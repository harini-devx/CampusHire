
package CampusHire.controller;

import CampusHire.admin.Admin;
import CampusHire.service.AdminService;
import CampusHire.dto.LoginRequest;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    // Admin Registration
    @PostMapping("/register")
    public ResponseEntity<?> registerAdmin(@RequestBody Admin admin) {

        try {
            Admin savedAdmin = adminService.registerAdmin(admin);

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(savedAdmin);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(e.getMessage());
        }
    }

    // Admin Login
    @PostMapping("/login")
    public ResponseEntity<?> loginAdmin(
            @RequestBody LoginRequest loginRequest) {

        try {
            Admin admin = adminService.loginAdmin(
                    loginRequest.getEmail(),
                    loginRequest.getPassword()
            );

            return ResponseEntity.ok(admin);

        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(e.getMessage());
        }
    }
}

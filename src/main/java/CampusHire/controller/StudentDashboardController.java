
package CampusHire.controller;

import CampusHire.entity.Student;
import CampusHire.repository.StudentRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/student/dashboard")
@CrossOrigin(origins = "*")
public class StudentDashboardController {

    private final StudentRepository studentRepository;

    public StudentDashboardController(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // View Student Profile
    @GetMapping("/{id}")
    public ResponseEntity<?> getStudentDashboard(@PathVariable Long id) {

        return studentRepository.findById(id)
                .map(student -> ResponseEntity.ok(student))
                .orElse(ResponseEntity.notFound().build());
    }

    // Update Student Profile
    @PutMapping("/{id}")
    public ResponseEntity<?> updateStudentProfile(
            @PathVariable Long id,
            @RequestBody Student updatedStudent) {

        return studentRepository.findById(id)
                .map(student -> {

                    student.setName(updatedStudent.getName());
                    student.setEmail(updatedStudent.getEmail());
                    student.setDepartment(updatedStudent.getDepartment());

                    Student savedStudent = studentRepository.save(student);

                    return ResponseEntity.ok(savedStudent);
                })
                .orElse(ResponseEntity.notFound().build());
    }
}

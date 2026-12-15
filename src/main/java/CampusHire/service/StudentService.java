
package CampusHire.service;

import CampusHire.entity.Student;
import CampusHire.repository.StudentRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;

    public StudentService(StudentRepository studentRepository,
                          PasswordEncoder passwordEncoder) {
        this.studentRepository = studentRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Student Registration
    public Student registerStudent(Student student) {

        if (studentRepository.existsByEmail(student.getEmail())) {
            throw new RuntimeException("Email already registered!");
        }

        if (studentRepository.existsByRegisterNumber(student.getRegisterNumber())) {
            throw new RuntimeException("Register number already exists!");
        }

        String encodedPassword =
                passwordEncoder.encode(student.getPassword());

        student.setPassword(encodedPassword);

        return studentRepository.save(student);
    }

    // Student Login
    public Student loginStudent(String email, String rawPassword) {

        Student student = studentRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("Invalid email or password!"));

        if (!passwordEncoder.matches(rawPassword, student.getPassword())) {
            throw new RuntimeException("Invalid email or password!");
        }

        return student;
    }
    // Find student by email
public Student findByEmail(String email) {
    return studentRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("Student not found"));
}

// Encode password using BCrypt
public String encodePassword(String password) {
    return passwordEncoder.encode(password);
}

// Save student
public Student saveStudent(Student student) {
    return studentRepository.save(student);
}
}

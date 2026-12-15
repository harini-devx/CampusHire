package CampusHire.repository;

import CampusHire.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {

    boolean existsByEmail(String email);

    boolean existsByRegisterNumber(String registerNumber);

    Optional<Student> findByEmail(String email);
}
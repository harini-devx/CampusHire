
package CampusHire.repository;

import CampusHire.application.JobApplication;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JobApplicationRepository
        extends JpaRepository<JobApplication, Long> {

    List<JobApplication> findByStudentId(Long studentId);

    List<JobApplication> findByJobId(Long jobId);

    boolean existsByStudentIdAndJobId(Long studentId, Long jobId);
}

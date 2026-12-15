
package CampusHire.controller;

import CampusHire.application.JobApplication;
import CampusHire.repository.JobApplicationRepository;
import CampusHire.repository.StudentRepository;
import CampusHire.repository.JobRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "*")
public class JobApplicationController {

    private final JobApplicationRepository applicationRepository;
    private final StudentRepository studentRepository;
    private final JobRepository jobRepository;

    public JobApplicationController(
            JobApplicationRepository applicationRepository,
            StudentRepository studentRepository,
            JobRepository jobRepository) {

        this.applicationRepository = applicationRepository;
        this.studentRepository = studentRepository;
        this.jobRepository = jobRepository;
    }

    // Apply for a Job
    @PostMapping("/apply/{studentId}/{jobId}")
    public ResponseEntity<?> applyForJob(
            @PathVariable Long studentId,
            @PathVariable Long jobId) {

        if (!studentRepository.existsById(studentId)) {
            return ResponseEntity.badRequest()
                    .body("Student not found!");
        }

        if (!jobRepository.existsById(jobId)) {
            return ResponseEntity.badRequest()
                    .body("Job not found!");
        }

        if (applicationRepository
                .existsByStudentIdAndJobId(studentId, jobId)) {
            return ResponseEntity.badRequest()
                    .body("You have already applied for this job!");
        }

        JobApplication application = new JobApplication();

        application.setStudentId(studentId);
        application.setJobId(jobId);
        application.setAppliedDate(LocalDate.now());
        application.setStatus("Pending");

        return ResponseEntity.ok(
                applicationRepository.save(application));
    }

    // View Student Applications
    @GetMapping("/student/{studentId}")
    public List<JobApplication> getStudentApplications(
            @PathVariable Long studentId) {

        return applicationRepository.findByStudentId(studentId);
    }

    // View Applicants for a Job
    @GetMapping("/job/{jobId}")
    public List<JobApplication> getJobApplicants(
            @PathVariable Long jobId) {

        return applicationRepository.findByJobId(jobId);
    }

    // Update Application Status
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateApplicationStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        return applicationRepository.findById(id)
                .map(application -> {

                    application.setStatus(status);

                    return ResponseEntity.ok(
                            applicationRepository.save(application));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}

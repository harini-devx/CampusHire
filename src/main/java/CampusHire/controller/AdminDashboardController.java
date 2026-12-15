
package CampusHire.controller;

import CampusHire.repository.StudentRepository;
import CampusHire.repository.CompanyRepository;
import CampusHire.repository.JobRepository;
import CampusHire.repository.JobApplicationRepository;

import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.List;

@RestController
@RequestMapping("/api/admin/dashboard")
@CrossOrigin(origins = "*")
public class AdminDashboardController {

    private final StudentRepository studentRepository;
    private final CompanyRepository companyRepository;
    private final JobRepository jobRepository;
    private final JobApplicationRepository applicationRepository;

    public AdminDashboardController(
            StudentRepository studentRepository,
            CompanyRepository companyRepository,
            JobRepository jobRepository,
            JobApplicationRepository applicationRepository) {

        this.studentRepository = studentRepository;
        this.companyRepository = companyRepository;
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
    }

    // View Dashboard Statistics
    @GetMapping
    public Map<String, Long> getDashboardStatistics() {

        Map<String, Long> statistics = new HashMap<>();

        statistics.put("totalStudents", studentRepository.count());
        statistics.put("totalCompanies", companyRepository.count());
        statistics.put("totalJobs", jobRepository.count());
        statistics.put("totalApplications", applicationRepository.count());

        return statistics;
     
    }
    
    // Admin View All Students
    @GetMapping("/students")
    public List<CampusHire.entity.Student> getAllStudents() {
        return studentRepository.findAll();
    }
        // Admin View All Companies
    @GetMapping("/companies")
    public List<CampusHire.company.Company> getAllCompanies() {
        return companyRepository.findAll();
    }
        // Admin View All Jobs
    @GetMapping("/jobs")
    public List<CampusHire.job.Job> getAllJobs() {
        return jobRepository.findAll();
    }
        // Admin View All Applications
    @GetMapping("/applications")
    public List<CampusHire.application.JobApplication> getAllApplications() {
        return applicationRepository.findAll();
    }
    

}

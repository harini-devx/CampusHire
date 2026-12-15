
package CampusHire.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;

@RestController
@RequestMapping("/api/student/resume")
@CrossOrigin(origins = "*")
public class ResumeController {

    private final String uploadDirectory = "uploads";

    // Upload Student Resume
    @PostMapping("/upload/{studentId}")
    public ResponseEntity<?> uploadResume(
            @PathVariable Long studentId,
            @RequestParam("file") MultipartFile file) {

        try {
            if (file.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body("Please select a resume file!");
            }

            String fileName = "student_" + studentId + "_" +
                    System.currentTimeMillis() + ".pdf";

            Path uploadPath = Paths.get(uploadDirectory);

            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            Path filePath = uploadPath.resolve(fileName);

            Files.copy(file.getInputStream(), filePath,
                    StandardCopyOption.REPLACE_EXISTING);

            return ResponseEntity.ok(
                    "Resume uploaded successfully: " + fileName
            );

        } catch (IOException e) {
            return ResponseEntity.internalServerError()
                    .body("Resume upload failed!");
        }
    }
}

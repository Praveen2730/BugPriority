
package BugPriority.service;

import BugPriority.entity.Bug;
import BugPriority.repository.BugRepository;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@Service
public class BugService {

    private final BugRepository bugRepository;

    public BugService(BugRepository bugRepository) {
        this.bugRepository = bugRepository;
    }

    public Bug saveBug(Bug bug) {

        double score = (bug.getSeverity() * 3)
                + (bug.getBusinessImpact() * 3)
                + (bug.getFrequency() * 2)
                + (bug.getUsersAffected() * 2)
                + (bug.getSecurityImpact() * 4);

        if (!bug.isWorkaroundAvailable()) {
            score += 10;
        }

        bug.setPriorityScore(score);

        if (score >= 60) {
            bug.setPriorityLevel("CRITICAL");
        } else if (score >= 40) {
            bug.setPriorityLevel("HIGH");
        } else if (score >= 20) {
            bug.setPriorityLevel("MEDIUM");
        } else {
            bug.setPriorityLevel("LOW");
        }

        return bugRepository.save(bug);
    }

    public List<Bug> getAllBugs() {
        return bugRepository.findAllByOrderByPriorityScoreDesc();
    }

    public Bug getBugById(Long id) {
        return bugRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Bug not found"));
    }

    public Bug updateBug(Long id, Bug updatedBug) {

        Bug bug = getBugById(id);

        bug.setTitle(updatedBug.getTitle());
        bug.setDescription(updatedBug.getDescription());
        bug.setSeverity(updatedBug.getSeverity());
        bug.setBusinessImpact(updatedBug.getBusinessImpact());
        bug.setFrequency(updatedBug.getFrequency());
        bug.setUsersAffected(updatedBug.getUsersAffected());
        bug.setWorkaroundAvailable(updatedBug.isWorkaroundAvailable());
        bug.setSecurityImpact(updatedBug.getSecurityImpact());

        return saveBug(bug);
    }

    public Bug updateStatus(Long id, String status) {

        if (!List.of("OPEN", "IN_PROGRESS", "RESOLVED").contains(status)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid status");
        }

        Bug bug = getBugById(id);
        bug.setStatus(status);

        return bugRepository.save(bug);
    }

    public void deleteBug(Long id) {
        Bug bug = getBugById(id);
        bugRepository.delete(bug);
    }
}

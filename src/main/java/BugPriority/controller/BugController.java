package BugPriority.controller;

import jakarta.validation.Valid;
import BugPriority.entity.Bug;
import BugPriority.service.BugService;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import java.util.List;

@RestController
@RequestMapping("/api/bugs")
public class BugController {

    private final BugService bugService;

    public BugController(BugService bugService) {
        this.bugService = bugService;
    }

    @PostMapping
    public Bug createBug(@Valid @RequestBody Bug bug)   {
        return bugService.saveBug(bug);
    }

    @GetMapping
    public List<Bug> getAllBugs() {
        return bugService.getAllBugs();
    }

    @GetMapping("/{id}")
    public Bug getBugById(@PathVariable Long id) {
        return bugService.getBugById(id);
    }

    @PutMapping("/{id}")
    public Bug updateBug(@PathVariable Long id,
                         @RequestBody Bug bug) {
        return bugService.updateBug(id, bug);
    }

    @PatchMapping("/{id}/status")
    public Bug updateStatus(@PathVariable Long id,
                            @RequestParam String status) {
        return bugService.updateStatus(id, status);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteBug(@PathVariable Long id) {
        bugService.deleteBug(id);
    }
}

package movieAplication.MovieMaze.controller;

import movieAplication.MovieMaze.model.SearchRecord;
import movieAplication.MovieMaze.model.SearchRequest;
import movieAplication.MovieMaze.service.SearchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/search")
public class SearchController {

    @Autowired
    private SearchService searchService;

    @PostMapping("/track")
    public ResponseEntity<Void> trackSearch(@RequestBody SearchRequest request) {
        searchService.trackSearch(request.getSearchTerm(), request.getPosterUrl(), request.getMovieId());
        return ResponseEntity.ok().build();
    }

    @GetMapping("/records")
    public ResponseEntity<List<SearchRecord>> getAllSearchRecords() {
        List<SearchRecord> records = searchService.getAllSearchRecords();
        return ResponseEntity.ok(records);
    }
}


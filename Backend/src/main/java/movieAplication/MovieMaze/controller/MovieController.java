package movieAplication.MovieMaze.controller;

import movieAplication.MovieMaze.model.UserMovie;
import movieAplication.MovieMaze.service.MovieService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/movies")
public class MovieController {

    @Autowired
    private MovieService movieService;

    @PostMapping("/save")
    public ResponseEntity<String> saveMovie(@RequestBody Map<String, Long> payload) {
        try {
            Long userId = payload.get("userId");
            Long movieId = payload.get("movieId");

            String result = movieService.saveMovie(userId, movieId);

            return ResponseEntity.ok(result);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Došlo je do greške prilikom čuvanja filma.");
        }
    }

    @GetMapping("/savedMovies")
    public ResponseEntity<List<UserMovie>> getSavedMoviesByUser(@RequestParam Long userId) {
        try {
            List<UserMovie> savedMovies = movieService.getSavedMoviesByUserId(userId);
            return ResponseEntity.ok(savedMovies);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new ArrayList<>());
        }
    }

    @DeleteMapping("/delete")
    public ResponseEntity<String> deleteSavedMovie(@RequestParam Long userId, @RequestParam Long movieId) {
        try {
            movieService.deleteSavedMovie(userId, movieId);
            return ResponseEntity.ok("Successfully deleted movie");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("The error ocurred while deleting a saved movie.");
        }
    }

    @GetMapping("/savedMovies/count")
    public ResponseEntity<Integer> getSavedMoviesCountByUser(@RequestParam Long userId) {
        try {
            int count = movieService.getSavedMoviesCountByUserId(userId);
            return ResponseEntity.ok(count);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(0);
        }
    }
}


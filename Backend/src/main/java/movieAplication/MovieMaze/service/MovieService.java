package movieAplication.MovieMaze.service;

import movieAplication.MovieMaze.model.UserMovie;
import movieAplication.MovieMaze.repository.UserMovieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MovieService {

    @Autowired
    private UserMovieRepository userMovieRepository;

    public String saveMovie(Long userId, Long movieId) {
        if (userId == null || movieId == null) {
            throw new IllegalArgumentException("Error: userId and movieId cannot be null");
        }

        Optional<UserMovie> existingMovie = userMovieRepository.findByUserIdAndMovieId(userId, movieId);
        if (existingMovie.isPresent()) {
            return "This movie is already saved";
        }

        UserMovie userMovie = new UserMovie();
        userMovie.setUserId(userId);
        userMovie.setMovieId(movieId);

        userMovieRepository.save(userMovie);

        return "Movie saved";
    }


    public List<UserMovie> getSavedMoviesByUserId(Long userId) {
        return userMovieRepository.findByUserId(userId);
    }

    public void deleteSavedMovie(Long userId, Long movieId) {
        if (userId == null || movieId == null) {
            throw new IllegalArgumentException("UserId or movieId cannot be null");
        }

        Optional<UserMovie> existingMovie = userMovieRepository.findByUserIdAndMovieId(userId, movieId);
        if (existingMovie.isPresent()) {
            userMovieRepository.delete(existingMovie.get());
        } else {
            throw new IllegalArgumentException("The film is not found");
        }
    }

    public int getSavedMoviesCountByUserId(Long userId) {
        return userMovieRepository.findByUserId(userId).size();
    }
}


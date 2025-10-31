package movieAplication.MovieMaze.repository;

import movieAplication.MovieMaze.model.UserMovie;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserMovieRepository extends JpaRepository<UserMovie, Long> {


    List<UserMovie> findByUserId(Long userId);

    Optional<UserMovie> findByUserIdAndMovieId(Long userId, Long movieId);
}
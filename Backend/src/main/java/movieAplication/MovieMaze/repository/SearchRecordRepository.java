package movieAplication.MovieMaze.repository;

import movieAplication.MovieMaze.model.SearchRecord;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface SearchRecordRepository extends JpaRepository<SearchRecord, Long> {
    Optional<SearchRecord> findBySearchTerm(String searchTerm);
}


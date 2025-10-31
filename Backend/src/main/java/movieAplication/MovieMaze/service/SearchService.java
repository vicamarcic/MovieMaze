package movieAplication.MovieMaze.service;

import movieAplication.MovieMaze.model.SearchRecord;
import movieAplication.MovieMaze.repository.SearchRecordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SearchService {

    @Autowired
    private SearchRecordRepository searchRecordRepository;

    public void trackSearch(String searchTerm, String posterUrl, String movieId) {
        Optional<SearchRecord> searchRecordOptional = searchRecordRepository.findBySearchTerm(searchTerm);

        if (searchRecordOptional.isPresent()) {
            SearchRecord existingRecord = searchRecordOptional.get();
            existingRecord.setSearchCount(existingRecord.getSearchCount() + 1);
            searchRecordRepository.save(existingRecord);
        } else {
            SearchRecord newRecord = new SearchRecord();
            newRecord.setSearchTerm(searchTerm);
            newRecord.setPosterUrl(posterUrl);
            newRecord.setMovieId(movieId);
            newRecord.setSearchCount(1);
            searchRecordRepository.save(newRecord);
        }
    }

    public List<SearchRecord> getAllSearchRecords() {
        return searchRecordRepository.findAll();
    }
}

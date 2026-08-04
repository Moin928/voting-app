package com.moin.voting_app.services;

import com.moin.voting_app.model.OptionVote;
import com.moin.voting_app.model.Poll;
import com.moin.voting_app.repositories.PollRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PollService {

    private final PollRepository pollRepository;

    public PollService(PollRepository pollRepository){
        this.pollRepository = pollRepository;
    }

    public Poll createPoll(Poll poll) {
        return pollRepository.save(poll);
    }

    public List<Poll> getAllPolls() {
        return pollRepository.findAll();
    }

    public Optional<Poll> getPollById(Long id) {
        return pollRepository.findById(id);
    }

    public void vote(Long id, int optionIndex){
        //Get poll from DB
        Poll poll = pollRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Poll not found"));

        //Get all options
        List<OptionVote> options = poll.getOptions();

        //If index is not valid, throw error
        if(optionIndex < 0 || optionIndex > options.size()){
            throw new IllegalArgumentException("Invalid option index");
        }

        //Get selected option
        OptionVote selectedOption = options.get(optionIndex);

        //Increment the vote for selected option
        selectedOption.setVoteCount(selectedOption.getVoteCount() + 1);

        //Save incremented option into the database
        pollRepository.save(poll);
    }
}
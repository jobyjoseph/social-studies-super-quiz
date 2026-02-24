#!/usr/bin/env python3
"""
Script to shuffle quiz answers for chapter 2
"""

import json
import random
import sys

def shuffle_question_options(question):
    """Shuffle the options of a question and update the correct answer"""
    options = question['options']
    correct_answer = question['answer']
    
    # Get the correct answer text
    correct_text = options[correct_answer]
    
    # Create a list of all option texts
    option_texts = [options['A'], options['B'], options['C'], options['D']]
    
    # Shuffle the options
    random.shuffle(option_texts)
    
    # Create new options dict
    new_options = {
        'A': option_texts[0],
        'B': option_texts[1],
        'C': option_texts[2],
        'D': option_texts[3]
    }
    
    # Find which position the correct answer is now in
    for key, text in new_options.items():
        if text == correct_text:
            question['answer'] = key
            break
    
    question['options'] = new_options
    return question

def main():
    chapter = sys.argv[1] if len(sys.argv) > 1 else '1'
    filename = f'data/chapter-{chapter}.json'
    
    # Set seed for reproducibility but still random
    random.seed(42)
    
    # Load the questions
    try:
        with open(filename, 'r') as f:
            questions = json.load(f)
    except FileNotFoundError:
        print(f"Error: {filename} not found")
        return
    
    print(f"Total questions: {len(questions)}")
    
    # Count original distribution
    original_dist = {'A': 0, 'B': 0, 'C': 0, 'D': 0}
    for q in questions:
        original_dist[q['answer']] += 1
    
    print(f"Original distribution: {original_dist}")
    
    # Shuffle all questions
    for question in questions:
        shuffle_question_options(question)
    
    # Count new distribution
    new_dist = {'A': 0, 'B': 0, 'C': 0, 'D': 0}
    for q in questions:
        new_dist[q['answer']] += 1
    
    print(f"New distribution: {new_dist}")
    
    # Save the shuffled questions
    with open(filename, 'w') as f:
        json.dump(questions, f, indent=2)
    
    print(f"\n✓ Successfully shuffled answers in {filename}")

if __name__ == '__main__':
    main()

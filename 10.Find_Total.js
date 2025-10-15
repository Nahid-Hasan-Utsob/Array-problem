const totalCharacters = words => {
      words.reduce((sum, word) => sum + word.length, 0);
}

console.log(totalCharacters(["Hi", "JS", "World"]));

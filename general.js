const axios = require('axios');

// Function to retrieve all books (general search by a query)
async function getAllBooks(query) {
  try {
    const response = await axios.get(`https://www.googleapis.com{query}`);
    console.log(`Found ${response.data.totalItems} books for query "${query}":`);
    return response.data.items || [];
  } catch (error) {
    console.error('Error fetching all books:', error.message);
    return [];
  }
}

// Function to retrieve book details by ISBN
async function getBookByISBN(isbn) {
  try {
    // Google Books API search for ISBN: q=isbn:<your_isbn>
    const response = await axios.get(`https://www.googleapis.com{isbn}`);
    if (response.data.totalItems > 0) {
      const book = response.data.items[0].volumeInfo;
      console.log(`\nBook details for ISBN ${isbn}:`);
      console.log(`Title: ${book.title}, Author(s): ${book.authors ? book.authors.join(', ') : 'N/A'}`);
      return book;
    } else {
      console.log(`\nNo book found with ISBN ${isbn}`);
      return null;
    }
  } catch (error) {
    console.error(`Error fetching book by ISBN ${isbn}:`, error.message);
    return null;
  }
}

// Function to retrieve book details by Author
async function getBooksByAuthor(author) {
  try {
    // Google Books API search for author: q=inauthor:<author_name>
    const response = await axios.get(`https://www.googleapis.com{author}`);
    console.log(`\nBooks found for author "${author}":`);
    return response.data.items || [];
  } catch (error) {
    console.error(`Error fetching books by author ${author}:`, error.message);
    return [];
  }
}

// Function to retrieve book details by Title
async function getBooksByTitle(title) {
  try {
    // Google Books API search for title: q=intitle:<book_title>
    const response = await axios.get(`https://www.googleapis.com{title}`);
    console.log(`\nBooks found for title "${title}":`);
    return response.data.items || [];
  } catch (error) {
    console.error(`Error fetching books by title ${title}:`, error.message);
    return [];
  }
}

// Example usage
(async () => {
  await getBookByISBN('9780132350884'); // Example ISBN for "Clean Code"
  await getBooksByAuthor('Robert Martin');
  await getBooksByTitle('Dune');
})();

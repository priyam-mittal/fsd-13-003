import { books } from "../data.js";
import Book from "./Book";

const BookList = () => {
  if (!Array.isArray(books) || books.length === 0) {
    return (
      <section aria-label="Books" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <p className="text-center text-gray-500">No books available.</p>
      </section>
    );
  }

  return (
    <section aria-label="Books" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
        {books.map((item, index) => (
          <li
            key={item.id ?? item.name ?? `book-${index}`}
            className="w-full max-w-sm flex justify-center"
          >
            <Book {...item} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default BookList;
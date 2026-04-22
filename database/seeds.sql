INSERT INTO authors (first_name, last_name, nationality)
VALUES
('Robert', 'Martin', 'American'),
('Martin', 'Fowler', 'British'),
('Kent', 'Beck', 'American');

INSERT INTO books (title, isbn, year, available, author_id)
VALUES
('Clean Code', '9780132350884', 2008, true, 1),
('Clean Architecture', '9780134494166', 2017, true, 1),
('Refactoring', '9780201485677', 1999, true, 2),
('Patterns of Enterprise Application Architecture', '9780321127426', 2002, true, 2),
('Test Driven Development', '9780321146533', 2003, false, 3),
('Extreme Programming Explained', '9780321278654', 1999, true, 3),
('The Pragmatic Programmer', '9780201616224', 1999, true, 1);

INSERT INTO borrows (user_name, book_id, borrowed_at, returned_at)
VALUES
('Martin', 5, CURRENT_TIMESTAMP, NULL),
('Alice', 3, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);
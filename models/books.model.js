import db from '../utils/db.js';

export function findAllWithCuisineId() {
    return db('books')
        .join('authors', 'books.author_id', 'authors.id')
        .select('books.*', 'authors.name');
}

export function findById(id) {
    return db('books').where('id', id).first();
}

export function add(book) {
    return db('books').insert(book).returning('*');
}

export function findAllWithAuthorId() {
    return db('books')
        .join('authors', 'books.author_id', 'authors.id') // JOIN hai bảng tại đây
        .select(
            'books.*',
            'authors.name as author_name' // Lấy cột 'name' từ bảng authors và đổi tên thành 'author_name'
        );
}

export default {
    findAllWithCuisineId,
    findById,
    add,
    findAllWithAuthorId
}
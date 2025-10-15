import db from '../utils/db.js';

export function findAll(){
    return db('authors')
    .orderBy('id');
}

export function add(author) {
    return db('authors').insert(author).returning('*');
}
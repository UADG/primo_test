import { merge } from "./merge.js";

const collection_1 = [1, 4, 7, 10];
const collection_2 = [12, 9, 6, 3, 0];
const collection_3 = [2, 5, 8, 11];

console.log("Merged ascending:", merge(collection_1, collection_2, collection_3));
import "server-only";
import { listings } from "@/data/listings";
import {
  classDetails,
  disciplineRows,
  privateReview,
  publicDirectory,
} from "./directory";

// Review builds contain draft text in static HTML. Never promote one to a public host.
export const reviewing = privateReview(process.env);
export const directory = reviewing ? listings : publicDirectory(listings);
export const classes = classDetails(directory);
export const disciplines = disciplineRows(directory, classes);

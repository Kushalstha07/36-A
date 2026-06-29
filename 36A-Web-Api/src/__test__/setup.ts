import mongoose from "mongoose";
import { connectToMongoDB } from "../database/mongodb";
import { beforeAll, afterAll } from "@jest/globals";

beforeAll(async () => {
    // Connect to MongoDB before running tests
    await connectToMongoDB();
});

afterAll(async () => {
    // Clean up and disconnect after all tests
    await mongoose.connection.close();
});
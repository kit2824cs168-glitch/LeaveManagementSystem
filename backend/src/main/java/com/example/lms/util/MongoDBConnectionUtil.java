package com.example.lms.util;

import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoClients;
import com.mongodb.client.MongoDatabase;
import org.bson.Document;

/**
 * MongoDB Connection Utility Class.
 * Provides methods to create and manage connections to MongoDB.
 * Connection URI: mongodb://localhost:27017
 * Database: leave_management_system
 */
public class MongoDBConnectionUtil {

    private static final String CONNECTION_URI = "mongodb://localhost:27017";
    private static final String DATABASE_NAME = "leave_management_system";

    private static MongoClient mongoClient;

    /**
     * Returns a singleton MongoClient instance.
     */
    public static synchronized MongoClient getMongoClient() {
        if (mongoClient == null) {
            mongoClient = MongoClients.create(CONNECTION_URI);
        }
        return mongoClient;
    }

    /**
     * Returns the leave_management_system MongoDatabase.
     */
    public static MongoDatabase getDatabase() {
        return getMongoClient().getDatabase(DATABASE_NAME);
    }

    /**
     * Returns the connection URI.
     */
    public static String getConnectionUri() {
        return CONNECTION_URI;
    }

    /**
     * Returns the database name.
     */
    public static String getDatabaseName() {
        return DATABASE_NAME;
    }

    /**
     * Tests the MongoDB connection.
     * Returns true if the connection is successful, false otherwise.
     */
    public static boolean testConnection() {
        try {
            MongoDatabase db = getDatabase();
            // Run a ping command to verify connection
            db.runCommand(new Document("ping", 1));
            return true;
        } catch (Exception e) {
            System.err.println("[MongoDB] Connection test failed: " + e.getMessage());
            return false;
        }
    }

    /**
     * Closes the MongoClient connection pool gracefully.
     */
    public static synchronized void closeConnection() {
        if (mongoClient != null) {
            mongoClient.close();
            mongoClient = null;
            System.out.println("[MongoDB] Connection closed.");
        }
    }
}

package com.example.lms.util;

import com.mongodb.client.MongoDatabase;
import org.bson.Document;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

/**
 * MongoDB Test Connection Runner.
 *
 * Run this class directly (as a Java Application) to verify
 * that your Java project can connect to MongoDB.
 *
 * Connection: mongodb://localhost:27017
 * Database:   leave_management_system
 */
public class MongoDBTestConnection {

    public static void main(String[] args) {
        System.out.println("============================================");
        System.out.println("  MongoDB Connection Test");
        System.out.println("  Leave Management System");
        System.out.println("  " + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")));
        System.out.println("============================================");
        System.out.println();
        System.out.println("  URI       : " + MongoDBConnectionUtil.getConnectionUri());
        System.out.println("  Database  : " + MongoDBConnectionUtil.getDatabaseName());
        System.out.println();

        try {
            System.out.println("  Testing connection...");
            boolean connected = MongoDBConnectionUtil.testConnection();

            if (connected) {
                System.out.println("  ✅ CONNECTION SUCCESSFUL!");
                System.out.println();

                // Access the database and insert a verification document
                MongoDatabase db = MongoDBConnectionUtil.getDatabase();

                Document verificationDoc = new Document()
                        .append("testType", "Java Connection Test")
                        .append("project", "Leave Management System")
                        .append("status", "SUCCESS")
                        .append("javaVersion", System.getProperty("java.version"))
                        .append("timestamp", LocalDateTime.now().toString());

                db.getCollection("test_connection").insertOne(verificationDoc);
                System.out.println("  ✅ Test document inserted into 'test_connection' collection");

                // List all collections
                System.out.println();
                System.out.println("  Collections in '" + MongoDBConnectionUtil.getDatabaseName() + "':");
                for (String name : db.listCollectionNames()) {
                    System.out.println("    - " + name);
                }

                System.out.println();
                System.out.println("============================================");
                System.out.println("  RESULT: MongoDB is fully connected");
                System.out.println("  Your Java project is ready to use MongoDB!");
                System.out.println("============================================");

            } else {
                System.err.println("  ❌ CONNECTION FAILED!");
                System.err.println();
                System.err.println("  Troubleshooting steps:");
                System.err.println("  1. Ensure MongoDB is running: Check Task Manager for mongod.exe");
                System.err.println("  2. Verify port 27017 is open");
                System.err.println("  3. Check C:\\data\\log\\mongod.log for errors");
                System.err.println("  4. To restart MongoDB, run:");
                System.err.println("     C:\\Users\\LENOVO\\MongoDB\\bin\\mongod.exe --dbpath C:\\data\\db --port 27017");
                System.err.println();
                System.err.println("============================================");
                System.err.println("  RESULT: Connection FAILED");
                System.err.println("============================================");
                System.exit(1);
            }

        } catch (Exception e) {
            System.err.println("  ❌ ERROR: " + e.getMessage());
            e.printStackTrace();
            System.exit(1);
        } finally {
            MongoDBConnectionUtil.closeConnection();
        }
    }
}

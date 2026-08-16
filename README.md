# Voting App

A web based voting application built with Spring Boot that allows users to participate in polls, manage candidates, and view voting results. The application uses a MySQL database to store and manage voting data.

## Features

Create and manage voting polls

Add and manage candidates

Cast votes

View voting results

Store voting data in MySQL

Server side rendered pages using Thymeleaf

## Tech Stack

Java

Spring Boot

Spring Data JPA

Thymeleaf

Lombok

MySQL

Maven

## How It Works

Users can view available polls and cast their vote for a candidate. The application processes and stores each vote in the database and uses the stored data to display the current results.

## Getting Started

Clone the repository:

```bash
git clone <repository-url>
```

Go into the project:

```bash
cd voting-app
```

Configure your MySQL database and update the database settings in `application.properties`.

Run the application:

```bash
mvn spring-boot:run
```

Open:

```text
http://localhost:8080
```

## Purpose

This application was built to practice Spring Boot fundamentals, CRUD operations, database relationships, form handling, Thymeleaf, and working with persistent data.

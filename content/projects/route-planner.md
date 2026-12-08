---
title: Hiking route planner
summary: Plan hiking tours on OpenStreetMap data. A team project at FH Technikum Wien, built as a microservice pipeline behind a REST API.
icon: ph:mountains
# TODO: name the part you built, e.g. "Backend services" or "Frontend & API"
role: Team project · FH Technikum Wien
year: 2022 – 2024
category: coursework
status: finished
tags: [Java, Spring Boot, Hibernate, PostgreSQL, RabbitMQ, MinIO, Docker, OpenStreetMap, Microservices]
order: 10
---

The planner works with hiking tours on OpenStreetMap data, through a REST API and its own frontend. The backend is a small microservice pipeline rather than one monolith:

- a **Spring Boot** API with Hibernate
- **RabbitMQ** for messaging between the services
- **MinIO** for file storage
- **PostgreSQL** for persistent state
- **Docker** to run the stack

We worked in two-week sprints with Kanban, Jira and Git.

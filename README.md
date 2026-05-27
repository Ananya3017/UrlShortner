# URL Shortener 🔗

A scalable and efficient URL Shortener backend built using Java, Spring Boot, and MySQL.  
This application converts long URLs into short, shareable links and redirects users back to the original URL.

The project demonstrates backend development concepts such as REST APIs, database integration, layered architecture, Base62 encoding, and redirect handling.

---

# 🚀 Features

- Convert long URLs into short URLs
- Redirect short URLs to original URLs
- Base62 encoding for compact short links
- RESTful API architecture
- MySQL database integration
- Click count tracking
- Clean layered backend structure
- Built using Spring Boot and JPA

---

# 🛠 Tech Stack

## Backend
- Java 17
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate
- Lombok

## Database
- MySQL

## Tools
- Maven
- IntelliJ IDEA
- Postman
- Git & GitHub

---

# 📂 Project Structure

```text
src/main/java/com/urlshortener/urlshortener

├── controller
│   └── UrlController.java
│
├── entity
│   └── UrlMapping.java
│
├── repository
│   └── UrlRepository.java
│
├── service
│   └── UrlService.java
│
├── util
│   └── ShortUrlUtil.java
│
└── UrlshortenerApplication.java
```

---

# ⚙️ API Endpoints

## 1️⃣ Shorten URL

### Endpoint

```http
POST /shorten
```

### Request Body

```json
{
  "url": "https://google.com"
}
```

### Response

```json
{
  "shortUrl": "http://localhost:8080/b"
}
```

---

## 2️⃣ Redirect URL

### Endpoint

```http
GET /{shortCode}
```

### Example

```text
http://localhost:8080/b
```

### Redirects To

```text
https://google.com
```

---

# 🗄 Database Configuration

Update the `application.properties` file:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/url_shortener
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

---

# 🧾 Database Setup

Create the database in MySQL:

```sql
CREATE DATABASE url_shortener;
```

---

# ▶️ Running the Project

## 1️⃣ Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

---

## 2️⃣ Open Project

Open the project in IntelliJ IDEA.

---

## 3️⃣ Install Dependencies

Reload Maven dependencies.

---

## 4️⃣ Run Application

Run:

```bash
mvn spring-boot:run
```

OR run:

```text
UrlshortenerApplication.java
```

Application will start on:

```text
http://localhost:8080
```

---

# 🧪 Testing Using Postman

## Shorten URL

### Method

```http
POST
```

### URL

```text
http://localhost:8080/shorten
```

### Body

```json
{
  "url": "https://google.com"
}
```

---

## Test Redirect

Open the generated short URL in browser:

```text
http://localhost:8080/b
```

---

# 🧠 How It Works

## URL Shortening Flow

1. User sends a long URL
2. URL gets stored in MySQL database
3. Database generates a unique ID
4. ID is encoded using Base62
5. Encoded value becomes short code
6. Short URL is returned to user

---

## Redirect Flow

1. User opens short URL
2. Backend searches short code in database
3. Original URL is fetched
4. User is redirected to original website
5. Click count is incremented

---

# 🔑 Base62 Encoding

The project uses Base62 encoding to generate compact short URLs.

Character set:

```text
a-z A-Z 0-9
```

Example:

```text
1  → b
61 → 9
62 → ba
```

This helps create small and readable URLs.

---

# 📌 Current Features Implemented

- URL shortening
- URL redirection
- MySQL persistence
- Click tracking
- Base62 encoding
- REST APIs

---

# 🔮 Future Improvements

- Custom aliases
- URL expiration support
- Redis caching
- JWT authentication
- Swagger/OpenAPI documentation
- Analytics dashboard
- QR code generation
- Rate limiting
- Docker support
- Cloud deployment

---

# 💡 Learning Outcomes

This project helped in understanding:

- Spring Boot fundamentals
- REST API development
- JPA & Hibernate
- Database relationships
- Backend architecture
- HTTP redirection
- Encoding algorithms
- Maven dependency management

---

# 👨‍💻 Author

## Ananya Sharma

Backend Developer | Java & Spring Boot Enthusiast

```

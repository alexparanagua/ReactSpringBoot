###build app com maven e java 21
FROM mirror.gcr.io/library/maven:3.9.9-eclipse-temurin-21-alpine AS build
WORKDIR /app

### copiar dependencias
COPY pom.xml .
RUN mvn dependency:go-offline -B
##build app
COPY src ./src
RUN mvn clean package -DskipTests -B

#imagem final com j21
FROM mirror.gcr.io/library/eclipse-temurin:21-jre-alpine
WORKDIR /app

COPY --from=build /app/target/*.jar app.jar

EXPOSE 8081

ENV POSTGRES_HOST=db
RUN echo "POSTGRES_HOST=$POSTGRES_HOST" >> /etc/environment
ENTRYPOINT ["java", "-jar", "-Dspring.profiles.active=production", "app.jar"]
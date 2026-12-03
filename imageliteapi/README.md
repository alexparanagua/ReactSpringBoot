### subir banco
docker compose up -d
### derrubar
docker compose down
### verificar porta banco
sudo lsof -i :5432
### derrubar porta
sudo kill \<PID\>


### Configurar production profile
- Adicionar variáveis de ambiente no sistema operacional:
  - `POSTGRES_HOST`
  - `POSTGRES_USER`
  - `POSTGRES_PASSWORD`
- Executar a aplicação com o perfil de produção:
  -Dspring.profiles.active=production

### Criar pacote de instalação
- Executar o comando:
  - `mvn clean package -DskipTests`

#### Executar aplicação
- Executar o comando:
  - `java -jar target/imageliteapi-0.0.1-SNAPSHOT.jar --spring.profiles.active=production`

### subir apenas dockefile
- Executar o comando para buildar a imagem do docker:
  - `docker build -t imageliteapi .`
#### subir a imagem do docker
- Executar o comando para subir a imagem do docker:
  - `sudo docker run --rm -it \
  -p 8081:8081 \
  --network imageliteapi_app-network \
  -e POSTGRES_HOST=db \
  -e SPRING_DATASOURCE_URL=jdbc:postgresql://db:5432/imagelite \
  -e SPRING_DATASOURCE_USERNAME=postgres \
  -e SPRING_DATASOURCE_PASSWORD=postgres \
  imageliteapi` (--rm e -it são opcionais, mas úteis para testes)

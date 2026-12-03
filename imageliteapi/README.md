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
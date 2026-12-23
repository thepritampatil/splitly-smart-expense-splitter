package com.splitly.config;

import com.zaxxer.hikari.HikariDataSource;
import org.springframework.boot.jdbc.DataSourceBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.context.annotation.Profile;
import org.springframework.core.env.Environment;

import javax.sql.DataSource;
import java.net.URI;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;

/**
 * Normalizes PostgreSQL connection URLs provided by cloud hosts (Render, Railway, etc.).
 * Converts postgres:// or postgresql:// URLs to jdbc:postgresql:// format automatically.
 */
@Configuration
@Profile("prod")
public class ProdDataSourceConfig {

    @Bean
    @Primary
    public DataSource dataSource(Environment env) {
        String url = env.getProperty("spring.datasource.url", "");
        String username = env.getProperty("spring.datasource.username", "");
        String password = env.getProperty("spring.datasource.password", "");

        if (url.startsWith("postgres://") || url.startsWith("postgresql://")) {
            URI uri = URI.create(url);
            String host = uri.getHost();
            int port = uri.getPort();
            String path = uri.getRawPath();
            String query = uri.getRawQuery();

            StringBuilder jdbcUrl = new StringBuilder("jdbc:postgresql://").append(host);
            if (port != -1) {
                jdbcUrl.append(":").append(port);
            }
            if (path != null) {
                jdbcUrl.append(path);
            }
            if (query != null && !query.isBlank()) {
                jdbcUrl.append("?").append(query);
            }
            url = jdbcUrl.toString();

            String userInfo = uri.getRawUserInfo();
            if (userInfo != null && !userInfo.isBlank()) {
                String[] parts = userInfo.split(":", 2);
                if (username == null || username.isBlank() || "postgres".equals(username)) {
                    username = URLDecoder.decode(parts[0], StandardCharsets.UTF_8);
                }
                if ((password == null || password.isBlank()) && parts.length > 1) {
                    password = URLDecoder.decode(parts[1], StandardCharsets.UTF_8);
                }
            }
        }

        return DataSourceBuilder.create()
                .type(HikariDataSource.class)
                .driverClassName("org.postgresql.Driver")
                .url(url)
                .username(username)
                .password(password)
                .build();
    }
}

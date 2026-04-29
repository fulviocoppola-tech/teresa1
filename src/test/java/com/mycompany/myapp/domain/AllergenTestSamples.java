package com.mycompany.myapp.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class AllergenTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + (2L * Integer.MAX_VALUE));

    public static Allergen getAllergenSample1() {
        return new Allergen().id(1L).name("name1").code("code1").description("description1");
    }

    public static Allergen getAllergenSample2() {
        return new Allergen().id(2L).name("name2").code("code2").description("description2");
    }

    public static Allergen getAllergenRandomSampleGenerator() {
        return new Allergen()
            .id(longCount.incrementAndGet())
            .name(UUID.randomUUID().toString())
            .code(UUID.randomUUID().toString())
            .description(UUID.randomUUID().toString());
    }
}

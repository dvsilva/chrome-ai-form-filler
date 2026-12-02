import { faker } from "@faker-js/faker";

const generators = {
  "person.firstName": () => faker.person.firstName(),
  "person.lastName": () => faker.person.lastName(),
  "person.fullName": () => faker.person.fullName(),
  "internet.email": () => faker.internet.email().toLowerCase(),
  "internet.username": () => faker.internet.username().toLowerCase(),
  "internet.password": () => faker.internet.password({ length: 14, memorable: false }),
  "phone.number": () => faker.phone.number(),
  "location.streetAddress": () => faker.location.streetAddress(),
  "location.city": () => faker.location.city(),
  "location.state": () => faker.location.state(),
  "location.zipCode": () => faker.location.zipCode(),
  "date.past": () => faker.date.past({ years: 3 }).toISOString().slice(0, 10),
  "date.future": () => faker.date.future({ years: 1 }).toISOString().slice(0, 10),
  "number.int": () => String(faker.number.int({ min: 1, max: 100 })),
  "company.name": () => faker.company.name(),
  "lorem.sentence": () => faker.lorem.sentence()
};

export function listGenerators() {
  return Object.keys(generators);
}

export function generateValue(generator) {
  const fn = generators[generator];
  return fn ? fn() : null;
}

export function resolvePlanValues(plan, { preferLocal = true } = {}) {
  return plan.map((item) => {
    const hasValue = item.value !== null && item.value !== undefined && String(item.value).trim() !== "";
    const useLocal = Boolean(item.generator) && (preferLocal || !hasValue);
    return {
      ...item,
      value: useLocal ? generateValue(item.generator) ?? item.value : item.value,
      source: useLocal ? "faker" : item.source || "ai"
    };
  });
}

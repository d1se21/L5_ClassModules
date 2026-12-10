class Supplier {
  #id;
  #name;
  #isActive;
  #deleted = false;

  constructor(id, name, isActive) {
    this.id = id;
    this.name = name;
    this.isActive = isActive;
  }

  get id() {
    this._assertActive();
    return this.#id;
  }

  set id(value) {
    this._assertActive();
    if (!Number.isSafeInteger(value) || value <= 0) {
      throw new TypeError(
        "Номер поставщика должен быть положительным целым числом.",
      );
    }
    this.#id = value;
  }

  get name() {
    this._assertActive();
    return this.#name;
  }

  set name(value) {
    this._assertActive();
    this.#name = this.#normalizeName(value);
  }

  get isActive() {
    this._assertActive();
    return this.#isActive;
  }

  set isActive(value) {
    this._assertActive();
    if (typeof value !== "boolean") {
      throw new TypeError(
        "Статус поставщика должен быть логическим значением.",
      );
    }
    this.#isActive = value;
  }

  #normalizeName(value) {
    if (typeof value !== "string" || value.trim() === "") {
      throw new TypeError("Укажите название поставщика.");
    }
    return value.trim();
  }

  _assertActive() {
    if (this.#deleted) {
      throw new Error("Экземпляр поставщика удалён.");
    }
  }

  show() {
    console.log({
      id: this.id,
      name: this.name,
      isActive: this.isActive,
    });
  }

  delete() {
    this.#deleted = true;
    this.#id = undefined;
    this.#name = undefined;
    this.#isActive = undefined;
  }

  copy() {
    this._assertActive();
    return this;
  }

  static clone(supplier) {
    return new Supplier(supplier.id, supplier.name, supplier.isActive);
  }
}

class InternationalSupplier extends Supplier {
  #country;

  constructor(id, name, isActive, country) {
    super(id, name, isActive);
    this.country = country;
  }

  get country() {
    this._assertActive();
    return this.#country;
  }

  set country(value) {
    this._assertActive();
    if (typeof value !== "string" || value.trim() === "") {
      throw new TypeError("Укажите страну поставщика.");
    }
    this.#country = value.trim();
  }

  show() {
    console.log({
      id: this.id,
      name: this.name,
      isActive: this.isActive,
      country: this.country,
    });
  }

  delete() {
    super.delete();
    this.#country = undefined;
  }

  static clone(supplier) {
    return new InternationalSupplier(
      supplier.id,
      supplier.name,
      supplier.isActive,
      supplier.country,
    );
  }
}

const suppliers = [
  new InternationalSupplier(17, "СеверТрейд", true, "Беларусь"),
  new InternationalSupplier(24, "Балтик Снабжение", false, "Литва"),
];

suppliers.forEach((supplier) => supplier.show());

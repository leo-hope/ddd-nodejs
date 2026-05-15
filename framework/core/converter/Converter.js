class Converter {
  serialize(domainObject) {
    throw new Error('serialize() not implemented');
  }

  deserialize(dataObject) {
    throw new Error('deserialize() not implemented');
  }
}

module.exports = Converter;

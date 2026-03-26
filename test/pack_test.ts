import { pack } from '../src/pack';
import { expect } from 'chai';
import { describe, it } from 'mocha';

describe('Pack structure validation', () => {
  it('should export a valid pack object', () => {
    expect(pack).to.exist;
    expect(pack).to.be.an('object');
  });

  it('should have sync tables defined', () => {
    expect(pack.syncTables).to.be.an('array');
    expect(pack.syncTables.length).to.be.greaterThan(0);
  });

  it('should have expected sync table names', () => {
    const syncTableNames = pack.syncTables.map((st) => st.name);
    expect(syncTableNames).to.include('GisFeatureLayers');
    expect(syncTableNames).to.include('GisFeatureLayerFields');
    expect(syncTableNames).to.include('GisFeatureLayerFeatures');
  });

  it('should have at least 3 sync tables', () => {
    expect(pack.syncTables.length).to.be.at.least(3);
  });

  it('all sync tables should have required properties', () => {
    pack.syncTables.forEach((syncTable) => {
      expect(syncTable.name, 'sync table should have a name').to.be.a('string');
      expect(
        syncTable.name.length,
        `sync table name should not be empty`
      ).to.be.greaterThan(0);
      expect(
        syncTable.description,
        `${syncTable.name} should have a description`
      ).to.be.a('string');
      expect(
        syncTable.description!.length,
        `${syncTable.name} description should not be empty`
      ).to.be.greaterThan(0);
      expect(syncTable.schema, `${syncTable.name} should have a schema`).to
        .exist;
    });
  });

  it('all sync tables should have identity names', () => {
    pack.syncTables.forEach((syncTable) => {
      expect(
        syncTable.identityName,
        `${syncTable.name} should have an identityName`
      ).to.be.a('string');
    });
  });
});

describe('Pack formulas', () => {
  it('should have formulas array (may be empty if all formulas are commented out)', () => {
    expect(pack.formulas).to.be.an('array');
  });

  it('all formulas should have required properties', () => {
    pack.formulas.forEach((formula) => {
      expect(formula.name, 'formula should have a name').to.be.a('string');
      expect(
        formula.name.length,
        'formula name should not be empty'
      ).to.be.greaterThan(0);
      expect(
        formula.description,
        `${formula.name} should have a description`
      ).to.be.a('string');
      expect(
        formula.parameters,
        `${formula.name} should have parameters array`
      ).to.be.an('array');
      expect(
        formula.execute,
        `${formula.name} should have an execute function`
      ).to.be.a('function');
    });
  });
});

describe('Pack network domains', () => {
  it('should have network domains configured', () => {
    expect(pack.networkDomains).to.be.an('array');
    // The inspector pack may or may not have explicit network domains
    // depending on whether they are inherited from dynamic sync table configs
  });
});

describe('Pack metadata consistency', () => {
  it('should not have duplicate sync table names', () => {
    const names = pack.syncTables.map((st) => st.name);
    const uniqueNames = new Set(names);
    expect(uniqueNames.size).to.equal(names.length);
  });

  it('should not have duplicate formula names', () => {
    const names = pack.formulas.map((f) => f.name);
    const uniqueNames = new Set(names);
    expect(uniqueNames.size).to.equal(names.length);
  });

  it('sync table schemas should have properties defined', () => {
    pack.syncTables.forEach((syncTable) => {
      if (syncTable.schema) {
        expect(
          syncTable.schema.properties,
          `${syncTable.name} schema should have properties`
        ).to.exist;
      }
    });
  });
});

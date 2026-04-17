import { expect } from 'chai';
import { describe, it } from 'mocha';
import { pack } from '../src/pack';

describe('Pack structure validation', () => {
  it('should export a valid pack object', () => {
    expect(pack).to.exist;
    expect(pack).to.be.an('object');
  });

  it('should have ArcGIS network domains configured', () => {
    expect(pack.networkDomains).to.include('arcgis.com');
    expect(pack.networkDomains).to.include('www.arcgis.com');
    expect(pack.networkDomains).to.include('services.arcgis.com');
  });

  it('should have sync tables defined', () => {
    expect(pack.syncTables).to.be.an('array');
    expect(pack.syncTables.length).to.equal(5);
  });

  it('should have the expected sync table names', () => {
    const syncTableNames = pack.syncTables.map((st) => st.name);
    expect(syncTableNames).to.include('GisRestServicesDirectory');
    expect(syncTableNames).to.include('GisRestServicesAggregator');
    expect(syncTableNames).to.include('GisFeatureLayers');
    expect(syncTableNames).to.include('GisFeatureLayerFields');
    expect(syncTableNames).to.include('GisFeatureLayerFeatures');
  });

  it('should expose the services directory table with dynamic sync metadata', () => {
    const directoryTable = pack.syncTables.find(
      (syncTable) => syncTable.name === 'GisRestServicesDirectory'
    ) as any;
    expect(directoryTable).to.exist;
    expect(directoryTable.isDynamic).to.equal(true);
    expect(directoryTable.getName).to.exist;
    expect(directoryTable.listDynamicUrls).to.exist;
  });

  it('all sync tables should have required properties', () => {
    pack.syncTables.forEach((syncTable) => {
      expect(syncTable.name, 'sync table should have a name').to.be.a('string');
      expect(syncTable.description, `${syncTable.name} should have a description`).to
        .be.a('string');
      expect(syncTable.schema, `${syncTable.name} should have a schema`).to
        .exist;
      expect(syncTable.identityName, `${syncTable.name} should have an identityName`).to
        .be.a('string');
    });
  });
});

describe('Pack formulas', () => {
  it('should register the expected formulas', () => {
    const formulaNames = pack.formulas.map((formula) => formula.name);

    expect(formulaNames).to.include('GetToken');
    expect(formulaNames).to.include('RefreshToken');
    expect(formulaNames).to.include('ValidateToken');
    expect(formulaNames).to.include('LookupParcel');
    expect(formulaNames).to.include('LookupParcelByAPN');
    expect(formulaNames).to.include('LookupParcelByAddress');
    expect(formulaNames).to.include('LookupParcelByOwner');
    expect(formulaNames).to.include('ServiceInfo');
    expect(formulaNames).to.include('ListLayers');
    expect(formulaNames).to.include('QueryFeatures');
    expect(formulaNames).to.include('InspectService');
    expect(formulaNames).to.include('ValidateServiceUrl');
    expect(formulaNames).to.include('GetServiceMetadata');
  });

  it('all formulas should have required properties', () => {
    pack.formulas.forEach((formula) => {
      expect(formula.name, 'formula should have a name').to.be.a('string');
      expect(formula.description, `${formula.name} should have a description`).to
        .be.a('string');
      expect(formula.parameters, `${formula.name} should have parameters array`).to
        .be.an('array');
      expect(formula.execute, `${formula.name} should have an execute function`).to
        .be.a('function');
    });
  });
});

describe('Pack metadata consistency', () => {
  it('should not have duplicate sync table names', () => {
    const names = pack.syncTables.map((st) => st.name);
    expect(new Set(names).size).to.equal(names.length);
  });

  it('should not have duplicate formula names', () => {
    const names = pack.formulas.map((f) => f.name);
    expect(new Set(names).size).to.equal(names.length);
  });

  it('should expose only one services directory table', () => {
    const names = pack.syncTables.map((st) => st.name);
    expect(names.filter((name) => name === 'GisRestServicesDirectory')).to.have
      .lengthOf(1);
  });
});

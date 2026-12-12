var wms_layers = [];

var format_CaminosTerciariosydeInterfaz_0 = new ol.format.GeoJSON();
var features_CaminosTerciariosydeInterfaz_0 = format_CaminosTerciariosydeInterfaz_0.readFeatures(json_CaminosTerciariosydeInterfaz_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CaminosTerciariosydeInterfaz_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CaminosTerciariosydeInterfaz_0.addFeatures(features_CaminosTerciariosydeInterfaz_0);
var lyr_CaminosTerciariosydeInterfaz_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CaminosTerciariosydeInterfaz_0,
maxResolution:14.00223307613098,
 minResolution:0.00028004466152261963,

                style: style_CaminosTerciariosydeInterfaz_0,
                popuplayertitle: 'Caminos Terciarios y de Interfaz',
                interactive: false,
                title: '<img src="styles/legend/CaminosTerciariosydeInterfaz_0.png" /> Caminos Terciarios y de Interfaz'
            });
var format_InfluenciaRutasProvinciales1000m_1 = new ol.format.GeoJSON();
var features_InfluenciaRutasProvinciales1000m_1 = format_InfluenciaRutasProvinciales1000m_1.readFeatures(json_InfluenciaRutasProvinciales1000m_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_InfluenciaRutasProvinciales1000m_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InfluenciaRutasProvinciales1000m_1.addFeatures(features_InfluenciaRutasProvinciales1000m_1);
var lyr_InfluenciaRutasProvinciales1000m_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InfluenciaRutasProvinciales1000m_1, 
                style: style_InfluenciaRutasProvinciales1000m_1,
                popuplayertitle: 'Influencia Rutas Provinciales (1000 m)',
                interactive: false,
                title: '<img src="styles/legend/InfluenciaRutasProvinciales1000m_1.png" /> Influencia Rutas Provinciales (1000 m)'
            });
var format_RangosdeAccesibilidadRN40_2 = new ol.format.GeoJSON();
var features_RangosdeAccesibilidadRN40_2 = format_RangosdeAccesibilidadRN40_2.readFeatures(json_RangosdeAccesibilidadRN40_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RangosdeAccesibilidadRN40_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RangosdeAccesibilidadRN40_2.addFeatures(features_RangosdeAccesibilidadRN40_2);
var lyr_RangosdeAccesibilidadRN40_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RangosdeAccesibilidadRN40_2, 
                style: style_RangosdeAccesibilidadRN40_2,
                popuplayertitle: 'Rangos de Accesibilidad RN 40',
                interactive: false,
                title: '<img src="styles/legend/RangosdeAccesibilidadRN40_2.png" /> Rangos de Accesibilidad RN 40'
            });
var format_CoberturaFuentesdeAgua1500m_3 = new ol.format.GeoJSON();
var features_CoberturaFuentesdeAgua1500m_3 = format_CoberturaFuentesdeAgua1500m_3.readFeatures(json_CoberturaFuentesdeAgua1500m_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CoberturaFuentesdeAgua1500m_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CoberturaFuentesdeAgua1500m_3.addFeatures(features_CoberturaFuentesdeAgua1500m_3);
var lyr_CoberturaFuentesdeAgua1500m_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CoberturaFuentesdeAgua1500m_3, 
                style: style_CoberturaFuentesdeAgua1500m_3,
                popuplayertitle: 'Cobertura Fuentes de Agua (1500 m)',
                interactive: false,
                title: '<img src="styles/legend/CoberturaFuentesdeAgua1500m_3.png" /> Cobertura Fuentes de Agua (1500 m)'
            });
var format_Hidrografa_4 = new ol.format.GeoJSON();
var features_Hidrografa_4 = format_Hidrografa_4.readFeatures(json_Hidrografa_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Hidrografa_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hidrografa_4.addFeatures(features_Hidrografa_4);
var lyr_Hidrografa_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hidrografa_4, 
                style: style_Hidrografa_4,
                popuplayertitle: 'Hidrografía',
                interactive: false,
                title: '<img src="styles/legend/Hidrografa_4.png" /> Hidrografía'
            });
var format_CoberturaVegetalyCombustible_5 = new ol.format.GeoJSON();
var features_CoberturaVegetalyCombustible_5 = format_CoberturaVegetalyCombustible_5.readFeatures(json_CoberturaVegetalyCombustible_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CoberturaVegetalyCombustible_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CoberturaVegetalyCombustible_5.addFeatures(features_CoberturaVegetalyCombustible_5);
var lyr_CoberturaVegetalyCombustible_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CoberturaVegetalyCombustible_5, 
                style: style_CoberturaVegetalyCombustible_5,
                popuplayertitle: 'Cobertura Vegetal y Combustible',
                interactive: false,
                title: '<img src="styles/legend/CoberturaVegetalyCombustible_5.png" /> Cobertura Vegetal y Combustible'
            });
var format_CaminosSecundariosydeInterfaz_6 = new ol.format.GeoJSON();
var features_CaminosSecundariosydeInterfaz_6 = format_CaminosSecundariosydeInterfaz_6.readFeatures(json_CaminosSecundariosydeInterfaz_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CaminosSecundariosydeInterfaz_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CaminosSecundariosydeInterfaz_6.addFeatures(features_CaminosSecundariosydeInterfaz_6);
var lyr_CaminosSecundariosydeInterfaz_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CaminosSecundariosydeInterfaz_6,
maxResolution:14.00223307613098,
 minResolution:0.00028004466152261963,

                style: style_CaminosSecundariosydeInterfaz_6,
                popuplayertitle: 'Caminos Secundarios y de Interfaz',
                interactive: false,
                title: '<img src="styles/legend/CaminosSecundariosydeInterfaz_6.png" /> Caminos Secundarios y de Interfaz'
            });
var format_CuartelesdeBomberos_7 = new ol.format.GeoJSON();
var features_CuartelesdeBomberos_7 = format_CuartelesdeBomberos_7.readFeatures(json_CuartelesdeBomberos_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CuartelesdeBomberos_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CuartelesdeBomberos_7.addFeatures(features_CuartelesdeBomberos_7);
var lyr_CuartelesdeBomberos_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CuartelesdeBomberos_7, 
                style: style_CuartelesdeBomberos_7,
                popuplayertitle: 'Cuarteles de Bomberos',
                interactive: false,
                title: '<img src="styles/legend/CuartelesdeBomberos_7.png" /> Cuarteles de Bomberos'
            });
var format_ComisarasyDestacamentos_8 = new ol.format.GeoJSON();
var features_ComisarasyDestacamentos_8 = format_ComisarasyDestacamentos_8.readFeatures(json_ComisarasyDestacamentos_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ComisarasyDestacamentos_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ComisarasyDestacamentos_8.addFeatures(features_ComisarasyDestacamentos_8);
var lyr_ComisarasyDestacamentos_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ComisarasyDestacamentos_8, 
                style: style_ComisarasyDestacamentos_8,
                popuplayertitle: 'Comisarías y Destacamentos',
                interactive: false,
                title: '<img src="styles/legend/ComisarasyDestacamentos_8.png" /> Comisarías y Destacamentos'
            });
var format_provincias_argentina_9 = new ol.format.GeoJSON();
var features_provincias_argentina_9 = format_provincias_argentina_9.readFeatures(json_provincias_argentina_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_provincias_argentina_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_provincias_argentina_9.addFeatures(features_provincias_argentina_9);
var lyr_provincias_argentina_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_provincias_argentina_9, 
                style: style_provincias_argentina_9,
                popuplayertitle: 'provincias_argentina',
                interactive: false,
                title: '<img src="styles/legend/provincias_argentina_9.png" /> provincias_argentina'
            });
var format_Hidrografa_10 = new ol.format.GeoJSON();
var features_Hidrografa_10 = format_Hidrografa_10.readFeatures(json_Hidrografa_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Hidrografa_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hidrografa_10.addFeatures(features_Hidrografa_10);
var lyr_Hidrografa_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hidrografa_10, 
                style: style_Hidrografa_10,
                popuplayertitle: 'Hidrografía',
                interactive: false,
                title: '<img src="styles/legend/Hidrografa_10.png" /> Hidrografía'
            });
var format_RutaNacional40EjeTroncal_11 = new ol.format.GeoJSON();
var features_RutaNacional40EjeTroncal_11 = format_RutaNacional40EjeTroncal_11.readFeatures(json_RutaNacional40EjeTroncal_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RutaNacional40EjeTroncal_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RutaNacional40EjeTroncal_11.addFeatures(features_RutaNacional40EjeTroncal_11);
var lyr_RutaNacional40EjeTroncal_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RutaNacional40EjeTroncal_11, 
                style: style_RutaNacional40EjeTroncal_11,
                popuplayertitle: 'Ruta Nacional 40 (Eje Troncal)',
                interactive: false,
                title: '<img src="styles/legend/RutaNacional40EjeTroncal_11.png" /> Ruta Nacional 40 (Eje Troncal)'
            });
var format_RutasProvinciales_12 = new ol.format.GeoJSON();
var features_RutasProvinciales_12 = format_RutasProvinciales_12.readFeatures(json_RutasProvinciales_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RutasProvinciales_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RutasProvinciales_12.addFeatures(features_RutasProvinciales_12);
var lyr_RutasProvinciales_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RutasProvinciales_12, 
                style: style_RutasProvinciales_12,
                popuplayertitle: 'Rutas Provinciales',
                interactive: false,
                title: '<img src="styles/legend/RutasProvinciales_12.png" /> Rutas Provinciales'
            });
var format_LocalidadesyParajes_13 = new ol.format.GeoJSON();
var features_LocalidadesyParajes_13 = format_LocalidadesyParajes_13.readFeatures(json_LocalidadesyParajes_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LocalidadesyParajes_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LocalidadesyParajes_13.addFeatures(features_LocalidadesyParajes_13);
var lyr_LocalidadesyParajes_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LocalidadesyParajes_13, 
                style: style_LocalidadesyParajes_13,
                popuplayertitle: 'Localidades y Parajes',
                interactive: false,
                title: '<img src="styles/legend/LocalidadesyParajes_13.png" /> Localidades y Parajes'
            });
var format_UbicacionesCandidatasAByC_14 = new ol.format.GeoJSON();
var features_UbicacionesCandidatasAByC_14 = format_UbicacionesCandidatasAByC_14.readFeatures(json_UbicacionesCandidatasAByC_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UbicacionesCandidatasAByC_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UbicacionesCandidatasAByC_14.addFeatures(features_UbicacionesCandidatasAByC_14);
var lyr_UbicacionesCandidatasAByC_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UbicacionesCandidatasAByC_14, 
                style: style_UbicacionesCandidatasAByC_14,
                popuplayertitle: 'Ubicaciones Candidatas (A, B y C)',
                interactive: true,
                title: '<img src="styles/legend/UbicacionesCandidatasAByC_14.png" /> Ubicaciones Candidatas (A, B y C)'
            });
var format_BaseOperativaSeleccionada_15 = new ol.format.GeoJSON();
var features_BaseOperativaSeleccionada_15 = format_BaseOperativaSeleccionada_15.readFeatures(json_BaseOperativaSeleccionada_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BaseOperativaSeleccionada_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BaseOperativaSeleccionada_15.addFeatures(features_BaseOperativaSeleccionada_15);
var lyr_BaseOperativaSeleccionada_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BaseOperativaSeleccionada_15, 
                style: style_BaseOperativaSeleccionada_15,
                popuplayertitle: 'Base Operativa Seleccionada',
                interactive: true,
                title: '<img src="styles/legend/BaseOperativaSeleccionada_15.png" /> Base Operativa Seleccionada'
            });
var group_GRUPOEPropuestaFinal = new ol.layer.Group({
                                layers: [lyr_BaseOperativaSeleccionada_15,],
                                fold: 'open',
                                title: 'GRUPO E - Propuesta Final'});
var group_GRUPODAlternativas = new ol.layer.Group({
                                layers: [lyr_UbicacionesCandidatasAByC_14,],
                                fold: 'open',
                                title: 'GRUPO D - Alternativas'});
var group_GRUPOAContextoRegional = new ol.layer.Group({
                                layers: [lyr_provincias_argentina_9,lyr_Hidrografa_10,lyr_RutaNacional40EjeTroncal_11,lyr_RutasProvinciales_12,lyr_LocalidadesyParajes_13,],
                                fold: 'open',
                                title: 'GRUPO A - Contexto Regional'});
var group_GRUPOBDiagnsticoLocal = new ol.layer.Group({
                                layers: [lyr_CoberturaFuentesdeAgua1500m_3,lyr_Hidrografa_4,lyr_CoberturaVegetalyCombustible_5,lyr_CaminosSecundariosydeInterfaz_6,lyr_CuartelesdeBomberos_7,lyr_ComisarasyDestacamentos_8,],
                                fold: 'open',
                                title: 'GRUPO B - Diagnóstico Local'});
var group_GRUPOCCondicionantesTerritorialesAnlisisEspacial = new ol.layer.Group({
                                layers: [lyr_CaminosTerciariosydeInterfaz_0,lyr_InfluenciaRutasProvinciales1000m_1,lyr_RangosdeAccesibilidadRN40_2,],
                                fold: 'open',
                                title: 'GRUPO C - Condicionantes Territoriales (Análisis Espacial)'});

lyr_CaminosTerciariosydeInterfaz_0.setVisible(true);lyr_InfluenciaRutasProvinciales1000m_1.setVisible(true);lyr_RangosdeAccesibilidadRN40_2.setVisible(true);lyr_CoberturaFuentesdeAgua1500m_3.setVisible(true);lyr_Hidrografa_4.setVisible(true);lyr_CoberturaVegetalyCombustible_5.setVisible(true);lyr_CaminosSecundariosydeInterfaz_6.setVisible(true);lyr_CuartelesdeBomberos_7.setVisible(true);lyr_ComisarasyDestacamentos_8.setVisible(true);lyr_provincias_argentina_9.setVisible(true);lyr_Hidrografa_10.setVisible(true);lyr_RutaNacional40EjeTroncal_11.setVisible(true);lyr_RutasProvinciales_12.setVisible(true);lyr_LocalidadesyParajes_13.setVisible(true);lyr_UbicacionesCandidatasAByC_14.setVisible(true);lyr_BaseOperativaSeleccionada_15.setVisible(true);
var layersList = [group_GRUPOCCondicionantesTerritorialesAnlisisEspacial,group_GRUPOBDiagnsticoLocal,group_GRUPOAContextoRegional,group_GRUPODAlternativas,group_GRUPOEPropuestaFinal];
lyr_CaminosTerciariosydeInterfaz_0.set('fieldAliases', {'gid': 'gid', 'entidad': 'entidad', 'objeto': 'objeto', 'caa': 'caa', 'fdc': 'fdc', 'sag': 'sag', });
lyr_InfluenciaRutasProvinciales1000m_1.set('fieldAliases', {'fid': 'fid', 'gid': 'gid', 'rtn': 'rtn', 'typ': 'typ', 'rst': 'rst', 'hct': 'hct', 'fdc': 'fdc', 'sag': 'sag', });
lyr_RangosdeAccesibilidadRN40_2.set('fieldAliases', {'fid': 'fid', 'gid': 'gid', 'rtn': 'rtn', 'typ': 'typ', 'rst': 'rst', 'hct': 'hct', 'fdc': 'fdc', 'sag': 'sag', });
lyr_CoberturaFuentesdeAgua1500m_3.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'waterway': 'waterway', 'content': 'content', 'covered': 'covered', 'rapids_alt': 'rapids_alt', 'rapids_a_1': 'rapids_a_1', 'rapids_nam': 'rapids_nam', 'rapids_n_1': 'rapids_n_1', 'rapids_n_2': 'rapids_n_2', 'rapids_a_2': 'rapids_a_2', 'rapids': 'rapids', 'name_ru': 'name_ru', 'season': 'season', 'substance': 'substance', 'man_made': 'man_made', 'location': 'location', 'usage': 'usage', 'bridge': 'bridge', 'name_sv': 'name_sv', 'ship': 'ship', 'motorboat': 'motorboat', 'canoe': 'canoe', 'seasonal': 'seasonal', 'layer': 'layer', 'descriptio': 'descriptio', 'width': 'width', 'tunnel': 'tunnel', 'name_cy': 'name_cy', 'boat': 'boat', 'boundary': 'boundary', 'admin_leve': 'admin_leve', 'alt_name': 'alt_name', 'name_en': 'name_en', 'wikipedia': 'wikipedia', 'wikidata': 'wikidata', 'tidal': 'tidal', 'intermitte': 'intermitte', 'chile_codi': 'chile_codi', 'attributio': 'attributio', 'name': 'name', });
lyr_Hidrografa_4.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'natural': 'natural', 'reservoir_type': 'reservoir_type', 'surface': 'surface', 'wetland': 'wetland', 'leaf_type': 'leaf_type', 'leaf_cycle': 'leaf_cycle', 'place': 'place', 'tidal': 'tidal', 'salt': 'salt', 'intermittent': 'intermittent', 'name:es': 'name:es', 'access': 'access', 'source:zoomlevel': 'source:zoomlevel', 'source:tracer': 'source:tracer', 'source:position': 'source:position', 'description': 'description', 'name:en': 'name:en', 'name:cy': 'name:cy', 'alt_name': 'alt_name', 'wikipedia': 'wikipedia', 'wikidata': 'wikidata', 'water': 'water', 'type': 'type', 'name': 'name', 'ele': 'ele', });
lyr_CoberturaVegetalyCombustible_5.set('fieldAliases', {'gid': 'gid', 'entidad': 'entidad', 'objeto': 'objeto', 'fdc': 'fdc', 'sag': 'sag', });
lyr_CaminosSecundariosydeInterfaz_6.set('fieldAliases', {'gid': 'gid', 'entidad': 'entidad', 'objeto': 'objeto', 'fna1': 'fna1', 'gna1': 'gna1', 'nam1': 'nam1', 'fna2': 'fna2', 'gna2': 'gna2', 'nam2': 'nam2', 'fun': 'fun', 'rst': 'rst', 'typ': 'typ', 'mes': 'mes', 'hct': 'hct', 'loc': 'loc', 'fdc': 'fdc', 'nr': 'nr', 'sag': 'sag', });
lyr_CuartelesdeBomberos_7.set('fieldAliases', {'gid': 'gid', 'entidad': 'entidad', 'objeto': 'objeto', 'fna': 'fna', 'gna': 'gna', 'nam': 'nam', 'fdc': 'fdc', 'sag': 'sag', });
lyr_ComisarasyDestacamentos_8.set('fieldAliases', {'gid': 'gid', 'entidad': 'entidad', 'objeto': 'objeto', 'fna': 'fna', 'gna': 'gna', 'nam': 'nam', 'tes': 'tes', 'fdc': 'fdc', 'sag': 'sag', });
lyr_provincias_argentina_9.set('fieldAliases', {'PROV': 'PROV', 'NOMPROV': 'NOMPROV', 'PAIS': 'PAIS', 'FUENTE': 'FUENTE', 'auxiliary_storage_labeling_positionx': 'auxiliary_storage_labeling_positionx', 'auxiliary_storage_labeling_positiony': 'auxiliary_storage_labeling_positiony', 'auxiliary_storage_labeling_lineanchorpercent': 'auxiliary_storage_labeling_lineanchorpercent', 'auxiliary_storage_labeling_lineanchorclipping': 'auxiliary_storage_labeling_lineanchorclipping', 'auxiliary_storage_labeling_lineanchortype': 'auxiliary_storage_labeling_lineanchortype', 'auxiliary_storage_labeling_lineanchortextpoint': 'auxiliary_storage_labeling_lineanchortextpoint', });
lyr_Hidrografa_10.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'waterway': 'waterway', 'content': 'content', 'covered': 'covered', 'rapids:alt_name:es': 'rapids:alt_name:es', 'rapids:alt_name:en': 'rapids:alt_name:en', 'rapids:name:es': 'rapids:name:es', 'rapids:name:en': 'rapids:name:en', 'rapids:name': 'rapids:name', 'rapids:alt_name': 'rapids:alt_name', 'rapids': 'rapids', 'name:ru': 'name:ru', 'season': 'season', 'substance': 'substance', 'man_made': 'man_made', 'location': 'location', 'usage': 'usage', 'bridge': 'bridge', 'name:sv': 'name:sv', 'ship': 'ship', 'motorboat': 'motorboat', 'canoe': 'canoe', 'seasonal': 'seasonal', 'layer': 'layer', 'description': 'description', 'width': 'width', 'tunnel': 'tunnel', 'name:cy': 'name:cy', 'boat': 'boat', 'boundary': 'boundary', 'admin_level': 'admin_level', 'alt_name': 'alt_name', 'name:en': 'name:en', 'wikipedia': 'wikipedia', 'wikidata': 'wikidata', 'tidal': 'tidal', 'intermittent': 'intermittent', 'chile:codigo': 'chile:codigo', 'attribution': 'attribution', 'name': 'name', });
lyr_RutaNacional40EjeTroncal_11.set('fieldAliases', {'fid': 'fid', 'gid': 'gid', 'rtn': 'rtn', 'typ': 'typ', 'rst': 'rst', 'hct': 'hct', 'fdc': 'fdc', 'sag': 'sag', });
lyr_RutasProvinciales_12.set('fieldAliases', {'fid': 'fid', 'gid': 'gid', 'rtn': 'rtn', 'typ': 'typ', 'rst': 'rst', 'hct': 'hct', 'fdc': 'fdc', 'sag': 'sag', });
lyr_LocalidadesyParajes_13.set('fieldAliases', {'gid': 'gid', 'cod_pcia': 'cod_pcia', 'nom_pcia': 'nom_pcia', 'cod_depto': 'cod_depto', 'nom_depto': 'nom_depto', 'cod_ase': 'cod_ase', 'fna': 'fna', 'tipo_asent': 'tipo_asent', 'cod_aglo': 'cod_aglo', 'nom_aglo': 'nom_aglo', 'cod_agl': 'cod_agl', 'nom_agl': 'nom_agl', 'lat_gd': 'lat_gd', 'long_gd': 'long_gd', 'lat_gs': 'lat_gs', 'long_gs': 'long_gs', 'fdc': 'fdc', 'auxiliary_storage_labeling_positionx': 'auxiliary_storage_labeling_positionx', 'auxiliary_storage_labeling_positiony': 'auxiliary_storage_labeling_positiony', });
lyr_UbicacionesCandidatasAByC_14.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'nombre': 'nombre', 'accesib_vial': 'accesib_vial', 'pendiente': 'pendiente', 'dist_agua_m': 'dist_agua_m', 'dictamen': 'dictamen', });
lyr_BaseOperativaSeleccionada_15.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'nombre': 'nombre', 'accesib_vial': 'accesib_vial', 'pendiente': 'pendiente', 'dist_agua_m': 'dist_agua_m', 'dictamen': 'dictamen', });
lyr_CaminosTerciariosydeInterfaz_0.set('fieldImages', {'gid': 'Range', 'entidad': 'TextEdit', 'objeto': 'TextEdit', 'caa': 'TextEdit', 'fdc': 'TextEdit', 'sag': 'TextEdit', });
lyr_InfluenciaRutasProvinciales1000m_1.set('fieldImages', {'fid': 'TextEdit', 'gid': 'TextEdit', 'rtn': 'TextEdit', 'typ': 'TextEdit', 'rst': 'TextEdit', 'hct': 'TextEdit', 'fdc': 'TextEdit', 'sag': 'TextEdit', });
lyr_RangosdeAccesibilidadRN40_2.set('fieldImages', {'fid': 'TextEdit', 'gid': 'TextEdit', 'rtn': 'TextEdit', 'typ': 'TextEdit', 'rst': 'TextEdit', 'hct': 'TextEdit', 'fdc': 'TextEdit', 'sag': 'TextEdit', });
lyr_CoberturaFuentesdeAgua1500m_3.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'waterway': 'TextEdit', 'content': 'TextEdit', 'covered': 'TextEdit', 'rapids_alt': 'TextEdit', 'rapids_a_1': 'TextEdit', 'rapids_nam': 'TextEdit', 'rapids_n_1': 'TextEdit', 'rapids_n_2': 'TextEdit', 'rapids_a_2': 'TextEdit', 'rapids': 'TextEdit', 'name_ru': 'TextEdit', 'season': 'TextEdit', 'substance': 'TextEdit', 'man_made': 'TextEdit', 'location': 'TextEdit', 'usage': 'TextEdit', 'bridge': 'TextEdit', 'name_sv': 'TextEdit', 'ship': 'TextEdit', 'motorboat': 'TextEdit', 'canoe': 'TextEdit', 'seasonal': 'TextEdit', 'layer': 'TextEdit', 'descriptio': 'TextEdit', 'width': 'TextEdit', 'tunnel': 'TextEdit', 'name_cy': 'TextEdit', 'boat': 'TextEdit', 'boundary': 'TextEdit', 'admin_leve': 'TextEdit', 'alt_name': 'TextEdit', 'name_en': 'TextEdit', 'wikipedia': 'TextEdit', 'wikidata': 'TextEdit', 'tidal': 'TextEdit', 'intermitte': 'TextEdit', 'chile_codi': 'TextEdit', 'attributio': 'TextEdit', 'name': 'TextEdit', });
lyr_Hidrografa_4.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'natural': 'TextEdit', 'reservoir_type': 'TextEdit', 'surface': 'TextEdit', 'wetland': 'TextEdit', 'leaf_type': 'TextEdit', 'leaf_cycle': 'TextEdit', 'place': 'TextEdit', 'tidal': 'TextEdit', 'salt': 'TextEdit', 'intermittent': 'TextEdit', 'name:es': 'TextEdit', 'access': 'TextEdit', 'source:zoomlevel': 'TextEdit', 'source:tracer': 'TextEdit', 'source:position': 'TextEdit', 'description': 'TextEdit', 'name:en': 'TextEdit', 'name:cy': 'TextEdit', 'alt_name': 'TextEdit', 'wikipedia': 'TextEdit', 'wikidata': 'TextEdit', 'water': 'TextEdit', 'type': 'TextEdit', 'name': 'TextEdit', 'ele': 'TextEdit', });
lyr_CoberturaVegetalyCombustible_5.set('fieldImages', {'gid': 'Range', 'entidad': 'TextEdit', 'objeto': 'TextEdit', 'fdc': 'TextEdit', 'sag': 'TextEdit', });
lyr_CaminosSecundariosydeInterfaz_6.set('fieldImages', {'gid': 'Range', 'entidad': 'TextEdit', 'objeto': 'TextEdit', 'fna1': 'TextEdit', 'gna1': 'TextEdit', 'nam1': 'TextEdit', 'fna2': 'TextEdit', 'gna2': 'TextEdit', 'nam2': 'TextEdit', 'fun': 'TextEdit', 'rst': 'TextEdit', 'typ': 'TextEdit', 'mes': 'TextEdit', 'hct': 'TextEdit', 'loc': 'TextEdit', 'fdc': 'TextEdit', 'nr': 'TextEdit', 'sag': 'TextEdit', });
lyr_CuartelesdeBomberos_7.set('fieldImages', {'gid': 'Range', 'entidad': 'TextEdit', 'objeto': 'TextEdit', 'fna': 'TextEdit', 'gna': 'TextEdit', 'nam': 'TextEdit', 'fdc': 'TextEdit', 'sag': 'TextEdit', });
lyr_ComisarasyDestacamentos_8.set('fieldImages', {'gid': 'Range', 'entidad': 'TextEdit', 'objeto': 'TextEdit', 'fna': 'TextEdit', 'gna': 'TextEdit', 'nam': 'TextEdit', 'tes': 'TextEdit', 'fdc': 'TextEdit', 'sag': 'TextEdit', });
lyr_provincias_argentina_9.set('fieldImages', {'PROV': 'TextEdit', 'NOMPROV': 'TextEdit', 'PAIS': 'TextEdit', 'FUENTE': 'TextEdit', 'auxiliary_storage_labeling_positionx': 'Hidden', 'auxiliary_storage_labeling_positiony': 'Hidden', 'auxiliary_storage_labeling_lineanchorpercent': '', 'auxiliary_storage_labeling_lineanchorclipping': '', 'auxiliary_storage_labeling_lineanchortype': '', 'auxiliary_storage_labeling_lineanchortextpoint': '', });
lyr_Hidrografa_10.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'waterway': 'TextEdit', 'content': 'TextEdit', 'covered': 'TextEdit', 'rapids:alt_name:es': 'TextEdit', 'rapids:alt_name:en': 'TextEdit', 'rapids:name:es': 'TextEdit', 'rapids:name:en': 'TextEdit', 'rapids:name': 'TextEdit', 'rapids:alt_name': 'TextEdit', 'rapids': 'TextEdit', 'name:ru': 'TextEdit', 'season': 'TextEdit', 'substance': 'TextEdit', 'man_made': 'TextEdit', 'location': 'TextEdit', 'usage': 'TextEdit', 'bridge': 'TextEdit', 'name:sv': 'TextEdit', 'ship': 'TextEdit', 'motorboat': 'TextEdit', 'canoe': 'TextEdit', 'seasonal': 'TextEdit', 'layer': 'TextEdit', 'description': 'TextEdit', 'width': 'TextEdit', 'tunnel': 'TextEdit', 'name:cy': 'TextEdit', 'boat': 'TextEdit', 'boundary': 'TextEdit', 'admin_level': 'TextEdit', 'alt_name': 'TextEdit', 'name:en': 'TextEdit', 'wikipedia': 'TextEdit', 'wikidata': 'TextEdit', 'tidal': 'TextEdit', 'intermittent': 'TextEdit', 'chile:codigo': 'TextEdit', 'attribution': 'TextEdit', 'name': 'TextEdit', });
lyr_RutaNacional40EjeTroncal_11.set('fieldImages', {'fid': 'TextEdit', 'gid': 'Range', 'rtn': 'TextEdit', 'typ': 'Range', 'rst': 'Range', 'hct': 'Range', 'fdc': 'TextEdit', 'sag': 'TextEdit', });
lyr_RutasProvinciales_12.set('fieldImages', {'fid': 'TextEdit', 'gid': 'Range', 'rtn': 'TextEdit', 'typ': 'Range', 'rst': 'Range', 'hct': 'Range', 'fdc': 'TextEdit', 'sag': 'TextEdit', });
lyr_LocalidadesyParajes_13.set('fieldImages', {'gid': 'Range', 'cod_pcia': 'TextEdit', 'nom_pcia': 'TextEdit', 'cod_depto': 'TextEdit', 'nom_depto': 'TextEdit', 'cod_ase': 'TextEdit', 'fna': 'TextEdit', 'tipo_asent': 'TextEdit', 'cod_aglo': 'TextEdit', 'nom_aglo': 'TextEdit', 'cod_agl': 'TextEdit', 'nom_agl': 'TextEdit', 'lat_gd': 'TextEdit', 'long_gd': 'TextEdit', 'lat_gs': 'TextEdit', 'long_gs': 'TextEdit', 'fdc': 'TextEdit', 'auxiliary_storage_labeling_positionx': 'Hidden', 'auxiliary_storage_labeling_positiony': 'Hidden', });
lyr_UbicacionesCandidatasAByC_14.set('fieldImages', {'fid': 'TextEdit', 'id': 'Range', 'nombre': 'TextEdit', 'accesib_vial': 'TextEdit', 'pendiente': 'TextEdit', 'dist_agua_m': 'Range', 'dictamen': 'TextEdit', });
lyr_BaseOperativaSeleccionada_15.set('fieldImages', {'fid': 'TextEdit', 'id': 'Range', 'nombre': 'TextEdit', 'accesib_vial': 'TextEdit', 'pendiente': 'TextEdit', 'dist_agua_m': 'Range', 'dictamen': 'TextEdit', });
lyr_CaminosTerciariosydeInterfaz_0.set('fieldLabels', {'gid': 'no label', 'entidad': 'no label', 'objeto': 'no label', 'caa': 'no label', 'fdc': 'no label', 'sag': 'no label', });
lyr_InfluenciaRutasProvinciales1000m_1.set('fieldLabels', {'fid': 'no label', 'gid': 'no label', 'rtn': 'no label', 'typ': 'no label', 'rst': 'no label', 'hct': 'no label', 'fdc': 'no label', 'sag': 'no label', });
lyr_RangosdeAccesibilidadRN40_2.set('fieldLabels', {'fid': 'no label', 'gid': 'no label', 'rtn': 'no label', 'typ': 'no label', 'rst': 'no label', 'hct': 'no label', 'fdc': 'no label', 'sag': 'no label', });
lyr_CoberturaFuentesdeAgua1500m_3.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'waterway': 'no label', 'content': 'no label', 'covered': 'no label', 'rapids_alt': 'no label', 'rapids_a_1': 'no label', 'rapids_nam': 'no label', 'rapids_n_1': 'no label', 'rapids_n_2': 'no label', 'rapids_a_2': 'no label', 'rapids': 'no label', 'name_ru': 'no label', 'season': 'no label', 'substance': 'no label', 'man_made': 'no label', 'location': 'no label', 'usage': 'no label', 'bridge': 'no label', 'name_sv': 'no label', 'ship': 'no label', 'motorboat': 'no label', 'canoe': 'no label', 'seasonal': 'no label', 'layer': 'no label', 'descriptio': 'no label', 'width': 'no label', 'tunnel': 'no label', 'name_cy': 'no label', 'boat': 'no label', 'boundary': 'no label', 'admin_leve': 'no label', 'alt_name': 'no label', 'name_en': 'no label', 'wikipedia': 'no label', 'wikidata': 'no label', 'tidal': 'no label', 'intermitte': 'no label', 'chile_codi': 'no label', 'attributio': 'no label', 'name': 'no label', });
lyr_Hidrografa_4.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'natural': 'no label', 'reservoir_type': 'no label', 'surface': 'no label', 'wetland': 'no label', 'leaf_type': 'no label', 'leaf_cycle': 'no label', 'place': 'no label', 'tidal': 'no label', 'salt': 'no label', 'intermittent': 'no label', 'name:es': 'no label', 'access': 'no label', 'source:zoomlevel': 'no label', 'source:tracer': 'no label', 'source:position': 'no label', 'description': 'no label', 'name:en': 'no label', 'name:cy': 'no label', 'alt_name': 'no label', 'wikipedia': 'no label', 'wikidata': 'no label', 'water': 'no label', 'type': 'no label', 'name': 'no label', 'ele': 'no label', });
lyr_CoberturaVegetalyCombustible_5.set('fieldLabels', {'gid': 'no label', 'entidad': 'no label', 'objeto': 'no label', 'fdc': 'no label', 'sag': 'no label', });
lyr_CaminosSecundariosydeInterfaz_6.set('fieldLabels', {'gid': 'no label', 'entidad': 'no label', 'objeto': 'no label', 'fna1': 'no label', 'gna1': 'no label', 'nam1': 'no label', 'fna2': 'no label', 'gna2': 'no label', 'nam2': 'no label', 'fun': 'no label', 'rst': 'no label', 'typ': 'no label', 'mes': 'no label', 'hct': 'no label', 'loc': 'no label', 'fdc': 'no label', 'nr': 'no label', 'sag': 'no label', });
lyr_CuartelesdeBomberos_7.set('fieldLabels', {'gid': 'no label', 'entidad': 'no label', 'objeto': 'no label', 'fna': 'no label', 'gna': 'no label', 'nam': 'no label', 'fdc': 'no label', 'sag': 'no label', });
lyr_ComisarasyDestacamentos_8.set('fieldLabels', {'gid': 'no label', 'entidad': 'no label', 'objeto': 'no label', 'fna': 'no label', 'gna': 'no label', 'nam': 'no label', 'tes': 'no label', 'fdc': 'no label', 'sag': 'no label', });
lyr_provincias_argentina_9.set('fieldLabels', {'PROV': 'no label', 'NOMPROV': 'no label', 'PAIS': 'no label', 'FUENTE': 'no label', 'auxiliary_storage_labeling_lineanchorpercent': 'no label', 'auxiliary_storage_labeling_lineanchorclipping': 'no label', 'auxiliary_storage_labeling_lineanchortype': 'no label', 'auxiliary_storage_labeling_lineanchortextpoint': 'no label', });
lyr_Hidrografa_10.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'waterway': 'no label', 'content': 'no label', 'covered': 'no label', 'rapids:alt_name:es': 'no label', 'rapids:alt_name:en': 'no label', 'rapids:name:es': 'no label', 'rapids:name:en': 'no label', 'rapids:name': 'no label', 'rapids:alt_name': 'no label', 'rapids': 'no label', 'name:ru': 'no label', 'season': 'no label', 'substance': 'no label', 'man_made': 'no label', 'location': 'no label', 'usage': 'no label', 'bridge': 'no label', 'name:sv': 'no label', 'ship': 'no label', 'motorboat': 'no label', 'canoe': 'no label', 'seasonal': 'no label', 'layer': 'no label', 'description': 'no label', 'width': 'no label', 'tunnel': 'no label', 'name:cy': 'no label', 'boat': 'no label', 'boundary': 'no label', 'admin_level': 'no label', 'alt_name': 'no label', 'name:en': 'no label', 'wikipedia': 'no label', 'wikidata': 'no label', 'tidal': 'no label', 'intermittent': 'no label', 'chile:codigo': 'no label', 'attribution': 'no label', 'name': 'no label', });
lyr_RutaNacional40EjeTroncal_11.set('fieldLabels', {'fid': 'no label', 'gid': 'no label', 'rtn': 'no label', 'typ': 'no label', 'rst': 'no label', 'hct': 'no label', 'fdc': 'no label', 'sag': 'no label', });
lyr_RutasProvinciales_12.set('fieldLabels', {'fid': 'no label', 'gid': 'no label', 'rtn': 'no label', 'typ': 'no label', 'rst': 'no label', 'hct': 'no label', 'fdc': 'no label', 'sag': 'no label', });
lyr_LocalidadesyParajes_13.set('fieldLabels', {'gid': 'no label', 'cod_pcia': 'no label', 'nom_pcia': 'no label', 'cod_depto': 'no label', 'nom_depto': 'no label', 'cod_ase': 'no label', 'fna': 'inline label - always visible', 'tipo_asent': 'no label', 'cod_aglo': 'no label', 'nom_aglo': 'no label', 'cod_agl': 'no label', 'nom_agl': 'inline label - always visible', 'lat_gd': 'no label', 'long_gd': 'no label', 'lat_gs': 'no label', 'long_gs': 'no label', 'fdc': 'no label', });
lyr_UbicacionesCandidatasAByC_14.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'nombre': 'inline label - visible with data', 'accesib_vial': 'inline label - visible with data', 'pendiente': 'inline label - visible with data', 'dist_agua_m': 'inline label - visible with data', 'dictamen': 'inline label - visible with data', });
lyr_BaseOperativaSeleccionada_15.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'nombre': 'inline label - visible with data', 'accesib_vial': 'inline label - visible with data', 'pendiente': 'inline label - visible with data', 'dist_agua_m': 'inline label - visible with data', 'dictamen': 'inline label - visible with data', });
lyr_BaseOperativaSeleccionada_15.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
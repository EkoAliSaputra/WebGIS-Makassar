var wms_layers = [];


var lyr_OSM_0 = new ol.layer.Tile({
    'title': 'OpenStreetMap',
    'type': 'base',
    'opacity': 1.0,
    source: new ol.source.XYZ({
        attributions: '&copy; <a href="https://www.openstreetmap.org/copyright">Kontributor OpenStreetMap</a>',
        url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
        maxZoom: 19
    })
});
var lyr_Positron_0 = new ol.layer.Tile({
    'title': 'CARTO Positron (terang)',
    'type': 'base',
    'opacity': 1.0,
    source: new ol.source.XYZ({
        attributions: '&copy; <a href="https://www.openstreetmap.org/copyright">Kontributor OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        url: 'https://{a-d}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',
        maxZoom: 20
    })
});
var lyr_OpenTopoMap_0 = new ol.layer.Tile({
    'title': 'OpenTopoMap (topografi)',
    'type': 'base',
    'opacity': 1.0,
    source: new ol.source.XYZ({
        attributions: '&copy; <a href="https://www.openstreetmap.org/copyright">Kontributor OpenStreetMap</a>, SRTM | Gaya peta: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)',
        url: 'https://{a-c}.tile.opentopomap.org/{z}/{x}/{y}.png',
        maxZoom: 17
    })
});
var baseGroup = new ol.layer.Group({
    'title': 'Peta Dasar',
    layers: [lyr_OpenTopoMap_0, lyr_Positron_0, lyr_OSM_0]
});
var format_BATAS_ADMINISTRASI_AR_1 = new ol.format.GeoJSON();
var features_BATAS_ADMINISTRASI_AR_1 = format_BATAS_ADMINISTRASI_AR_1.readFeatures(json_BATAS_ADMINISTRASI_AR_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BATAS_ADMINISTRASI_AR_1 = new ol.source.Vector({
    attributions: 'Batas wilayah: Peta Dasar Edisi 2021 (disesuaikan)',
});
jsonSource_BATAS_ADMINISTRASI_AR_1.addFeatures(features_BATAS_ADMINISTRASI_AR_1);
var lyr_BATAS_ADMINISTRASI_AR_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_BATAS_ADMINISTRASI_AR_1, 
                style: style_BATAS_ADMINISTRASI_AR_1,
                popuplayertitle: 'Batas Kelurahan Kota Makassar',
                interactive: true,
    title: 'Batas Kelurahan (per Kecamatan)<br />\
    <img src="styles/legend/BATAS_ADMINISTRASI_AR_1_0.png" /> Biringkanaya<br />\
    <img src="styles/legend/BATAS_ADMINISTRASI_AR_1_1.png" /> Bontoala<br />\
    <img src="styles/legend/BATAS_ADMINISTRASI_AR_1_2.png" /> Kepulauan Sangkarrang<br />\
    <img src="styles/legend/BATAS_ADMINISTRASI_AR_1_3.png" /> Makassar<br />\
    <img src="styles/legend/BATAS_ADMINISTRASI_AR_1_4.png" /> Mamajang<br />\
    <img src="styles/legend/BATAS_ADMINISTRASI_AR_1_5.png" /> Manggala<br />\
    <img src="styles/legend/BATAS_ADMINISTRASI_AR_1_6.png" /> Mariso<br />\
    <img src="styles/legend/BATAS_ADMINISTRASI_AR_1_7.png" /> Panakkukang<br />\
    <img src="styles/legend/BATAS_ADMINISTRASI_AR_1_8.png" /> Rappocini<br />\
    <img src="styles/legend/BATAS_ADMINISTRASI_AR_1_9.png" /> Tallo<br />\
    <img src="styles/legend/BATAS_ADMINISTRASI_AR_1_10.png" /> Tamalanrea<br />\
    <img src="styles/legend/BATAS_ADMINISTRASI_AR_1_11.png" /> Tamalate<br />\
    <img src="styles/legend/BATAS_ADMINISTRASI_AR_1_12.png" /> Ujung Pandang<br />\
    <img src="styles/legend/BATAS_ADMINISTRASI_AR_1_13.png" /> Ujung Tanah<br />\
    <img src="styles/legend/BATAS_ADMINISTRASI_AR_1_14.png" /> Wajo<br />' });

lyr_OSM_0.setVisible(true); lyr_Positron_0.setVisible(false); lyr_OpenTopoMap_0.setVisible(false);
lyr_BATAS_ADMINISTRASI_AR_1.setVisible(true);
var layersList = [baseGroup, lyr_BATAS_ADMINISTRASI_AR_1];
lyr_BATAS_ADMINISTRASI_AR_1.set('fieldAliases', {'KELURAHAN': 'Kelurahan', 'KECAMATAN': 'Kecamatan', 'KOTA': 'Kota', 'PROVINSI': 'Provinsi', 'LUAS_HA': 'Luas (ha)', 'SUMBER': 'Sumber data', 'OBJECTID': 'OBJECTID'});
lyr_BATAS_ADMINISTRASI_AR_1.set('fieldImages', {'KELURAHAN': '', 'KECAMATAN': '', 'KOTA': '', 'PROVINSI': '', 'LUAS_HA': '', 'SUMBER': '', 'OBJECTID': ''});
lyr_BATAS_ADMINISTRASI_AR_1.set('fieldLabels', {'KELURAHAN': 'inline label - always visible', 'KECAMATAN': 'inline label - always visible', 'KOTA': 'inline label - always visible', 'PROVINSI': 'inline label - always visible', 'LUAS_HA': 'inline label - visible with data', 'SUMBER': 'inline label - visible with data', 'OBJECTID': 'hidden field'});

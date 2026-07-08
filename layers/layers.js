var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_PaketDGunungkidulGunungkidul_KC_1 = new ol.format.GeoJSON();
var features_PaketDGunungkidulGunungkidul_KC_1 = format_PaketDGunungkidulGunungkidul_KC_1.readFeatures(json_PaketDGunungkidulGunungkidul_KC_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PaketDGunungkidulGunungkidul_KC_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PaketDGunungkidulGunungkidul_KC_1.addFeatures(features_PaketDGunungkidulGunungkidul_KC_1);
var lyr_PaketDGunungkidulGunungkidul_KC_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PaketDGunungkidulGunungkidul_KC_1, 
                style: style_PaketDGunungkidulGunungkidul_KC_1,
                popuplayertitle: 'Paket D (Gunungkidul) — Gunungkidul_KC',
                interactive: true,
    title: 'Paket D (Gunungkidul) — Gunungkidul_KC<br />\
    <img src="styles/legend/PaketDGunungkidulGunungkidul_KC_1_0.png" /> 94,06 - 96,13<br />\
    <img src="styles/legend/PaketDGunungkidulGunungkidul_KC_1_1.png" /> 96,13 - 97,14<br />\
    <img src="styles/legend/PaketDGunungkidulGunungkidul_KC_1_2.png" /> 97,14 - 97,84<br />\
    <img src="styles/legend/PaketDGunungkidulGunungkidul_KC_1_3.png" /> 97,84 - 98,62<br />\
    <img src="styles/legend/PaketDGunungkidulGunungkidul_KC_1_4.png" /> 98,62 - 100,36<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_PaketDGunungkidulGunungkidul_KC_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_PaketDGunungkidulGunungkidul_KC_1];
lyr_PaketDGunungkidulGunungkidul_KC_1.set('fieldAliases', {'WADMKC': 'WADMKC', 'Rasio Jenis Kelamin menurut Kecamatan, 2024_GUNUNGKIDUL — Sheet1_Rasio Jenis Kelamin': 'Rasio Jenis Kelamin menurut Kecamatan, 2024_GUNUNGKIDUL — Sheet1_Rasio Jenis Kelamin', });
lyr_PaketDGunungkidulGunungkidul_KC_1.set('fieldImages', {'WADMKC': 'TextEdit', 'Rasio Jenis Kelamin menurut Kecamatan, 2024_GUNUNGKIDUL — Sheet1_Rasio Jenis Kelamin': 'TextEdit', });
lyr_PaketDGunungkidulGunungkidul_KC_1.set('fieldLabels', {'WADMKC': 'inline label - always visible', 'Rasio Jenis Kelamin menurut Kecamatan, 2024_GUNUNGKIDUL — Sheet1_Rasio Jenis Kelamin': 'inline label - always visible', });
lyr_PaketDGunungkidulGunungkidul_KC_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
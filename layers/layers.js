var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_DesaSumatera_1 = new ol.format.GeoJSON();
var features_DesaSumatera_1 = format_DesaSumatera_1.readFeatures(json_DesaSumatera_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaSumatera_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaSumatera_1.addFeatures(features_DesaSumatera_1);
var lyr_DesaSumatera_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaSumatera_1, 
                style: style_DesaSumatera_1,
                popuplayertitle: 'Desa Sumatera',
                interactive: true,
                title: '<img src="styles/legend/DesaSumatera_1.png" /> Desa Sumatera'
            });
var format_jln_2 = new ol.format.GeoJSON();
var features_jln_2 = format_jln_2.readFeatures(json_jln_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jln_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jln_2.addFeatures(features_jln_2);
var lyr_jln_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jln_2, 
                style: style_jln_2,
                popuplayertitle: 'jln',
                interactive: true,
                title: '<img src="styles/legend/jln_2.png" /> jln'
            });
var format_bangunan_3 = new ol.format.GeoJSON();
var features_bangunan_3 = format_bangunan_3.readFeatures(json_bangunan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bangunan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bangunan_3.addFeatures(features_bangunan_3);
var lyr_bangunan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bangunan_3, 
                style: style_bangunan_3,
                popuplayertitle: 'bangunan',
                interactive: true,
                title: '<img src="styles/legend/bangunan_3.png" /> bangunan'
            });

lyr_GoogleMaps_0.setVisible(true);lyr_DesaSumatera_1.setVisible(true);lyr_jln_2.setVisible(true);lyr_bangunan_3.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_DesaSumatera_1,lyr_jln_2,lyr_bangunan_3];
lyr_DesaSumatera_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', 'photos': 'photos', });
lyr_jln_2.set('fieldAliases', {'id': 'id', 'jln': 'jln', });
lyr_bangunan_3.set('fieldAliases', {'id': 'id', 'bangunan': 'bangunan', 'photos': 'photos', });
lyr_DesaSumatera_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', 'photos': '', });
lyr_jln_2.set('fieldImages', {'id': 'TextEdit', 'jln': 'TextEdit', });
lyr_bangunan_3.set('fieldImages', {'id': 'TextEdit', 'bangunan': 'TextEdit', 'photos': 'ExternalResource', });
lyr_DesaSumatera_1.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', 'photos': 'no label', });
lyr_jln_2.set('fieldLabels', {'id': 'no label', 'jln': 'no label', });
lyr_bangunan_3.set('fieldLabels', {'id': 'no label', 'bangunan': 'no label', 'photos': 'no label', });
lyr_bangunan_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
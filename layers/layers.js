var wms_layers = [];


        var lyr_ESRIGraylight_0 = new ol.layer.Tile({
            'title': 'ESRI Gray (light)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_halte_ptkecamatan_genteng_arshp_1 = new ol.format.GeoJSON();
var features_halte_ptkecamatan_genteng_arshp_1 = format_halte_ptkecamatan_genteng_arshp_1.readFeatures(json_halte_ptkecamatan_genteng_arshp_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_halte_ptkecamatan_genteng_arshp_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_halte_ptkecamatan_genteng_arshp_1.addFeatures(features_halte_ptkecamatan_genteng_arshp_1);
var lyr_halte_ptkecamatan_genteng_arshp_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_halte_ptkecamatan_genteng_arshp_1, 
                style: style_halte_ptkecamatan_genteng_arshp_1,
                popuplayertitle: 'halte_pt — kecamatan_genteng_ar.shp',
                interactive: true,
                title: '<img src="styles/legend/halte_ptkecamatan_genteng_arshp_1.png" /> halte_pt — kecamatan_genteng_ar.shp'
            });
var format_CLIP_2 = new ol.format.GeoJSON();
var features_CLIP_2 = format_CLIP_2.readFeatures(json_CLIP_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CLIP_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CLIP_2.addFeatures(features_CLIP_2);
var lyr_CLIP_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CLIP_2, 
                style: style_CLIP_2,
                popuplayertitle: 'CLIP',
                interactive: true,
                title: '<img src="styles/legend/CLIP_2.png" /> CLIP'
            });
var format_dissolvebaru_3 = new ol.format.GeoJSON();
var features_dissolvebaru_3 = format_dissolvebaru_3.readFeatures(json_dissolvebaru_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_dissolvebaru_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_dissolvebaru_3.addFeatures(features_dissolvebaru_3);
var lyr_dissolvebaru_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_dissolvebaru_3, 
                style: style_dissolvebaru_3,
                popuplayertitle: 'dissolve baru',
                interactive: true,
                title: '<img src="styles/legend/dissolvebaru_3.png" /> dissolve baru'
            });
var format_intersection400m_4 = new ol.format.GeoJSON();
var features_intersection400m_4 = format_intersection400m_4.readFeatures(json_intersection400m_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_intersection400m_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_intersection400m_4.addFeatures(features_intersection400m_4);
var lyr_intersection400m_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_intersection400m_4, 
                style: style_intersection400m_4,
                popuplayertitle: 'intersection 400m',
                interactive: true,
                title: '<img src="styles/legend/intersection400m_4.png" /> intersection 400m'
            });
var format_area400mbarufix_5 = new ol.format.GeoJSON();
var features_area400mbarufix_5 = format_area400mbarufix_5.readFeatures(json_area400mbarufix_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_area400mbarufix_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_area400mbarufix_5.addFeatures(features_area400mbarufix_5);
var lyr_area400mbarufix_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_area400mbarufix_5, 
                style: style_area400mbarufix_5,
                popuplayertitle: 'area 400m baru fix',
                interactive: true,
    title: 'area 400m baru fix<br />\
    <img src="styles/legend/area400mbarufix_5_0.png" /> 56,459<br />\
    <img src="styles/legend/area400mbarufix_5_1.png" /> 79,174<br />\
    <img src="styles/legend/area400mbarufix_5_2.png" /> 82,781<br />' });
var format_AREA400MJALANKAKI5MENIT_6 = new ol.format.GeoJSON();
var features_AREA400MJALANKAKI5MENIT_6 = format_AREA400MJALANKAKI5MENIT_6.readFeatures(json_AREA400MJALANKAKI5MENIT_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AREA400MJALANKAKI5MENIT_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AREA400MJALANKAKI5MENIT_6.addFeatures(features_AREA400MJALANKAKI5MENIT_6);
var lyr_AREA400MJALANKAKI5MENIT_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AREA400MJALANKAKI5MENIT_6, 
                style: style_AREA400MJALANKAKI5MENIT_6,
                popuplayertitle: 'AREA 400M JALAN KAKI 5 MENIT',
                interactive: true,
    title: 'AREA 400M JALAN KAKI 5 MENIT<br />\
    <img src="styles/legend/AREA400MJALANKAKI5MENIT_6_0.png" /> 17,219<br />\
    <img src="styles/legend/AREA400MJALANKAKI5MENIT_6_1.png" /> 20,826<br />\
    <img src="styles/legend/AREA400MJALANKAKI5MENIT_6_2.png" /> 43,541<br />' });
var format_halte_ptjalan_cleanshp_7 = new ol.format.GeoJSON();
var features_halte_ptjalan_cleanshp_7 = format_halte_ptjalan_cleanshp_7.readFeatures(json_halte_ptjalan_cleanshp_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_halte_ptjalan_cleanshp_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_halte_ptjalan_cleanshp_7.addFeatures(features_halte_ptjalan_cleanshp_7);
var lyr_halte_ptjalan_cleanshp_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_halte_ptjalan_cleanshp_7, 
                style: style_halte_ptjalan_cleanshp_7,
                popuplayertitle: 'halte_pt — jalan_clean.shp',
                interactive: true,
                title: '<img src="styles/legend/halte_ptjalan_cleanshp_7.png" /> halte_pt — jalan_clean.shp'
            });
var format_halte_8 = new ol.format.GeoJSON();
var features_halte_8 = format_halte_8.readFeatures(json_halte_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_halte_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_halte_8.addFeatures(features_halte_8);
var lyr_halte_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_halte_8, 
                style: style_halte_8,
                popuplayertitle: 'halte',
                interactive: true,
                title: '<img src="styles/legend/halte_8.png" /> halte'
            });

lyr_ESRIGraylight_0.setVisible(true);lyr_halte_ptkecamatan_genteng_arshp_1.setVisible(true);lyr_CLIP_2.setVisible(true);lyr_dissolvebaru_3.setVisible(true);lyr_intersection400m_4.setVisible(true);lyr_area400mbarufix_5.setVisible(true);lyr_AREA400MJALANKAKI5MENIT_6.setVisible(true);lyr_halte_ptjalan_cleanshp_7.setVisible(true);lyr_halte_8.setVisible(true);
var layersList = [lyr_ESRIGraylight_0,lyr_halte_ptkecamatan_genteng_arshp_1,lyr_CLIP_2,lyr_dissolvebaru_3,lyr_intersection400m_4,lyr_area400mbarufix_5,lyr_AREA400MJALANKAKI5MENIT_6,lyr_halte_ptjalan_cleanshp_7,lyr_halte_8];
lyr_halte_ptkecamatan_genteng_arshp_1.set('fieldAliases', {'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', });
lyr_CLIP_2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'cost_level': 'cost_level', });
lyr_dissolvebaru_3.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'cost_level': 'cost_level', });
lyr_intersection400m_4.set('fieldAliases', {'cost_level': 'cost_level', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', });
lyr_area400mbarufix_5.set('fieldAliases', {'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'Nama_Halte': 'Nama_Halte', 'id': 'id', 'halte_pt �': 'halte_pt �', 'jangkauan': 'jangkauan', 'area': 'area', 'persentase': 'persentase', 'tidak pers': 'tidak pers', });
lyr_AREA400MJALANKAKI5MENIT_6.set('fieldAliases', {'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'Nama_Halte': 'Nama_Halte', 'id': 'id', 'halte_pt �': 'halte_pt �', 'jangkauan': 'jangkauan', 'area': 'area', 'persentase': 'persentase', 'tidak pers': 'tidak pers', });
lyr_halte_ptjalan_cleanshp_7.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'bridge': 'bridge', 'tunnel': 'tunnel', 'width': 'width', 'highway': 'highway', 'surface': 'surface', 'railway': 'railway', 'layer': 'layer', 'oneway': 'oneway', 'name': 'name', 'smoothness': 'smoothness', });
lyr_halte_8.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'id': 'id', 'halte_pt — Informasi Halte_.csv_RUTE': 'halte_pt — Informasi Halte_.csv_RUTE', });
lyr_halte_ptkecamatan_genteng_arshp_1.set('fieldImages', {'full_id': '', 'Kecamatan': '', 'Kelurahan': '', });
lyr_CLIP_2.set('fieldImages', {'fid': '', 'id': '', 'cost_level': '', });
lyr_dissolvebaru_3.set('fieldImages', {'fid': '', 'id': '', 'cost_level': '', });
lyr_intersection400m_4.set('fieldImages', {'cost_level': '', 'Kecamatan': '', 'Kelurahan': '', });
lyr_area400mbarufix_5.set('fieldImages', {'full_id': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', 'Nama_Halte': 'TextEdit', 'id': 'TextEdit', 'halte_pt �': 'TextEdit', 'jangkauan': 'TextEdit', 'area': 'TextEdit', 'persentase': 'TextEdit', 'tidak pers': 'TextEdit', });
lyr_AREA400MJALANKAKI5MENIT_6.set('fieldImages', {'full_id': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', 'Nama_Halte': 'TextEdit', 'id': 'TextEdit', 'halte_pt �': 'TextEdit', 'jangkauan': 'TextEdit', 'area': 'TextEdit', 'persentase': 'TextEdit', 'tidak pers': 'TextEdit', });
lyr_halte_ptjalan_cleanshp_7.set('fieldImages', {'fid': '', 'osm_id': '', 'bridge': '', 'tunnel': '', 'width': '', 'highway': '', 'surface': '', 'railway': '', 'layer': '', 'oneway': '', 'name': '', 'smoothness': '', });
lyr_halte_8.set('fieldImages', {'Nama_Halte': 'TextEdit', 'Keterangan': 'TextEdit', 'id': 'TextEdit', 'halte_pt — Informasi Halte_.csv_RUTE': 'TextEdit', });
lyr_halte_ptkecamatan_genteng_arshp_1.set('fieldLabels', {'full_id': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'no label', });
lyr_CLIP_2.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'cost_level': 'no label', });
lyr_dissolvebaru_3.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'cost_level': 'no label', });
lyr_intersection400m_4.set('fieldLabels', {'cost_level': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'no label', });
lyr_area400mbarufix_5.set('fieldLabels', {'full_id': 'no label', 'Kecamatan': 'inline label - always visible', 'Kelurahan': 'inline label - always visible', 'Nama_Halte': 'inline label - always visible', 'id': 'no label', 'halte_pt �': 'inline label - always visible', 'jangkauan': 'inline label - always visible', 'area': 'inline label - always visible', 'persentase': 'inline label - always visible', 'tidak pers': 'inline label - always visible', });
lyr_AREA400MJALANKAKI5MENIT_6.set('fieldLabels', {'full_id': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'no label', 'Nama_Halte': 'no label', 'id': 'no label', 'halte_pt �': 'no label', 'jangkauan': 'no label', 'area': 'no label', 'persentase': 'no label', 'tidak pers': 'no label', });
lyr_halte_ptjalan_cleanshp_7.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'bridge': 'no label', 'tunnel': 'no label', 'width': 'no label', 'highway': 'no label', 'surface': 'no label', 'railway': 'no label', 'layer': 'no label', 'oneway': 'no label', 'name': 'no label', 'smoothness': 'no label', });
lyr_halte_8.set('fieldLabels', {'Nama_Halte': 'no label', 'Keterangan': 'no label', 'id': 'no label', 'halte_pt — Informasi Halte_.csv_RUTE': 'no label', });
lyr_halte_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
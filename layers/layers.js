var wms_layers = [];


        var lyr_ESRITopo_0 = new ol.layer.Tile({
            'title': 'ESRI Topo',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Indian_States_1 = new ol.format.GeoJSON();
var features_Indian_States_1 = format_Indian_States_1.readFeatures(json_Indian_States_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Indian_States_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Indian_States_1.addFeatures(features_Indian_States_1);
var lyr_Indian_States_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Indian_States_1, 
                style: style_Indian_States_1,
                popuplayertitle: 'Indian_States',
                interactive: true,
    title: 'Indian_States<br />\
    <img src="styles/legend/Indian_States_1_0.png" /> 1<br />\
    <img src="styles/legend/Indian_States_1_1.png" /> 2<br />\
    <img src="styles/legend/Indian_States_1_2.png" /> 3<br />\
    <img src="styles/legend/Indian_States_1_3.png" /> 4<br />\
    <img src="styles/legend/Indian_States_1_4.png" /> 5<br />\
    <img src="styles/legend/Indian_States_1_5.png" /> 6<br />\
    <img src="styles/legend/Indian_States_1_6.png" /> 7<br />\
    <img src="styles/legend/Indian_States_1_7.png" /> 8<br />\
    <img src="styles/legend/Indian_States_1_8.png" /> 9<br />\
    <img src="styles/legend/Indian_States_1_9.png" /> 10<br />\
    <img src="styles/legend/Indian_States_1_10.png" /> 11<br />\
    <img src="styles/legend/Indian_States_1_11.png" /> 12<br />\
    <img src="styles/legend/Indian_States_1_12.png" /> 13<br />\
    <img src="styles/legend/Indian_States_1_13.png" /> 14<br />\
    <img src="styles/legend/Indian_States_1_14.png" /> 15<br />\
    <img src="styles/legend/Indian_States_1_15.png" /> 16<br />\
    <img src="styles/legend/Indian_States_1_16.png" /> 17<br />\
    <img src="styles/legend/Indian_States_1_17.png" /> 18<br />\
    <img src="styles/legend/Indian_States_1_18.png" /> 19<br />\
    <img src="styles/legend/Indian_States_1_19.png" /> 20<br />\
    <img src="styles/legend/Indian_States_1_20.png" /> 21<br />\
    <img src="styles/legend/Indian_States_1_21.png" /> 22<br />\
    <img src="styles/legend/Indian_States_1_22.png" /> 23<br />\
    <img src="styles/legend/Indian_States_1_23.png" /> 24<br />\
    <img src="styles/legend/Indian_States_1_24.png" /> 25<br />\
    <img src="styles/legend/Indian_States_1_25.png" /> 26<br />\
    <img src="styles/legend/Indian_States_1_26.png" /> 27<br />\
    <img src="styles/legend/Indian_States_1_27.png" /> 28<br />\
    <img src="styles/legend/Indian_States_1_28.png" /> 29<br />\
    <img src="styles/legend/Indian_States_1_29.png" /> 30<br />\
    <img src="styles/legend/Indian_States_1_30.png" /> 31<br />\
    <img src="styles/legend/Indian_States_1_31.png" /> 32<br />\
    <img src="styles/legend/Indian_States_1_32.png" /> 33<br />\
    <img src="styles/legend/Indian_States_1_33.png" /> 34<br />\
    <img src="styles/legend/Indian_States_1_34.png" /> 35<br />\
    <img src="styles/legend/Indian_States_1_35.png" /> 36<br />\
    <img src="styles/legend/Indian_States_1_36.png" /> <br />' });
var format_india_cities_2 = new ol.format.GeoJSON();
var features_india_cities_2 = format_india_cities_2.readFeatures(json_india_cities_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_india_cities_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_india_cities_2.addFeatures(features_india_cities_2);
cluster_india_cities_2 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_india_cities_2
});
var lyr_india_cities_2 = new ol.layer.Vector({
                declutter: false,
                source:cluster_india_cities_2, 
                style: style_india_cities_2,
                popuplayertitle: 'india_cities',
                interactive: true,
                title: '<img src="styles/legend/india_cities_2.png" /> india_cities'
            });

lyr_ESRITopo_0.setVisible(true);lyr_Indian_States_1.setVisible(true);lyr_india_cities_2.setVisible(true);
var layersList = [lyr_ESRITopo_0,lyr_Indian_States_1,lyr_india_cities_2];
lyr_Indian_States_1.set('fieldAliases', {'stname': 'stname', 'unq': 'unq', 'country': 'country', 'zones': 'zones', 'Area': 'Area', 'area_1': 'area_1', 'ID_1': 'ID_1', });
lyr_india_cities_2.set('fieldAliases', {'city': 'city', 'lat': 'lat', 'lng': 'lng', 'country': 'country', 'iso2': 'iso2', 'admin_name': 'admin_name', 'capital': 'capital', 'population': 'population', 'population_proper': 'population_proper', });
lyr_Indian_States_1.set('fieldImages', {'stname': '', 'unq': '', 'country': '', 'zones': '', 'Area': '', 'area_1': '', 'ID_1': '', });
lyr_india_cities_2.set('fieldImages', {'city': '', 'lat': '', 'lng': '', 'country': '', 'iso2': '', 'admin_name': '', 'capital': '', 'population': '', 'population_proper': '', });
lyr_Indian_States_1.set('fieldLabels', {'stname': 'no label', 'unq': 'no label', 'country': 'no label', 'zones': 'no label', 'Area': 'no label', 'area_1': 'no label', 'ID_1': 'no label', });
lyr_india_cities_2.set('fieldLabels', {'city': 'inline label - always visible', 'lat': 'hidden field', 'lng': 'no label', 'country': 'inline label - visible with data', 'iso2': 'no label', 'admin_name': 'no label', 'capital': 'no label', 'population': 'no label', 'population_proper': 'inline label - always visible', });
lyr_india_cities_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
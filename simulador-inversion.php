<?php
/*
Plugin Name: Simulador de Inversión Arpis
Description: Simulador de inversión con diseño personalizado.
Version: 3.1
Author: Webbo Marketing
*/

if ( ! defined( 'ABSPATH' ) ) exit;

function simulador_inversion_enqueue_scripts() {
    wp_enqueue_style('simulador-inversion-css', plugins_url('css/simulador-inversion.css', __FILE__), array(), '1.9');
    wp_enqueue_script('simulador-inversion-js', plugins_url('js/simulador-inversion.js', __FILE__), array('jquery'), '1.9', true);

    $projects = array(
        array(
            'id' => 'be_live',
            'title' => 'Be Live',
            'valor_m2' => '$15.990.000',
            'nota_amob' => '*El valor de la unidad puede variar según la etapa del proyecto.',
            'rentabilidad' => '22%'
        ),
        array(
            'id' => 'central_servicios',
            'title' => 'Central Servicios del Sur',
            'valor_m2' => '$5.555.000',
            'nota_amob' => '',
            'rentabilidad' => '16%'
        ),
    );

    wp_localize_script('simulador-inversion-js', 'simuladorInversionData', array(
        'projects' => $projects
    ));
}
add_action('wp_enqueue_scripts', 'simulador_inversion_enqueue_scripts');

function simulador_inversion_shortcode() {
    ob_start();
    ?>
    <div id="simulador-inversion"></div>
    <?php
    return ob_get_clean();
}
add_shortcode('simulador_inversion', 'simulador_inversion_shortcode');
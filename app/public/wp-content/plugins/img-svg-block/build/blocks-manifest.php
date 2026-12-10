<?php
// This file is generated. Do not modify it manually.
return array(
	'img-svg-block' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'stiftung-enzian/img-svg-block',
		'version' => '0.1.0',
		'title' => 'Bild mit SVG-Hintergrund',
		'category' => 'media',
		'icon' => 'smiley',
		'description' => 'Bild-Block mit optionalem SVG-Formhintergrund.',
		'example' => array(
			
		),
		'attributes' => array(
			'fg-type' => array(
				'type' => 'string',
				'default' => 'pixel'
			),
			'aspect-ratio' => array(
				'type' => 'string',
				'default' => ''
			),
			'width' => array(
				'type' => 'number',
				'default' => 100
			),
			'width-align' => array(
				'type' => 'string',
				'default' => 'center'
			),
			'img-url' => array(
				'type' => 'string'
			),
			'img-alt' => array(
				'type' => 'string'
			),
			'img-id' => array(
				'type' => 'string'
			),
			'img-width' => array(
				'type' => 'number'
			),
			'img-height' => array(
				'type' => 'number'
			),
			'fg-svg-url' => array(
				'type' => 'string'
			),
			'fg-svg-alt' => array(
				'type' => 'string'
			),
			'fg-svg-id' => array(
				'type' => 'string'
			),
			'fg-svg-color' => array(
				'type' => 'string'
			),
			'fg-textpath-enable' => array(
				'type' => 'boolean',
				'default' => false
			),
			'fg-textpath-url' => array(
				'type' => 'string'
			),
			'fg-textpath-alt' => array(
				'type' => 'string'
			),
			'fg-textpath-id' => array(
				'type' => 'string'
			),
			'fg-textpath-text' => array(
				'type' => 'string'
			),
			'fg-textpath-color' => array(
				'type' => 'string'
			),
			'fg-textpath-font-family' => array(
				'type' => 'string'
			),
			'fg-textpath-font-size' => array(
				'type' => 'string'
			),
			'fg-textpath-letter-spacing' => array(
				'type' => 'string'
			),
			'fg-svg-scale' => array(
				'type' => 'number',
				'default' => 0
			),
			'fg-focal-point' => array(
				'type' => 'object',
				'default' => array(
					'x' => 0.5,
					'y' => 0.5
				)
			),
			'svg-url' => array(
				'type' => 'string'
			),
			'svg-alt' => array(
				'type' => 'string'
			),
			'svg-id' => array(
				'type' => 'string'
			),
			'svg-fill-color' => array(
				'type' => 'string'
			),
			'svg-enable' => array(
				'type' => 'boolean',
				'default' => false
			),
			'img-mask-enable' => array(
				'type' => 'boolean',
				'default' => false
			),
			'svg-scale' => array(
				'type' => 'number',
				'default' => 0
			),
			'svg-focal-point' => array(
				'type' => 'object',
				'default' => array(
					'x' => 0.5,
					'y' => 0.5
				)
			)
		),
		'supports' => array(
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true
		),
		'textdomain' => 'img-svg-block',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php',
		'viewScript' => 'file:./view.js'
	)
);

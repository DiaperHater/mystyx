<?php
$name = !empty($args['name']) ? $args['name'] : 'point';
$class = !empty($args['class']) ? $args['class'] : '';
$width = !empty($args['width']) ? $args['width'] : 24;
$height = !empty($args['height']) ? $args['height'] : $width;
?>
<svg aria-hidden="true" width="<?= $width ?>" height="<?= $height ?>" class="<?= $class ?>">
  <use xlink:href="<?= esc_url(get_template_directory_uri()); ?>/assets/images/icons/sprite.svg?v=<?= S_VERSION ?>#icon-<?= $name ?>"></use>
</svg>
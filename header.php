<?php global $theme_helper; ?>
<!DOCTYPE html>
<html lang="ru">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">


  <title>
    <?php $yoast_title = get_post_meta(get_the_ID(), '_yoast_wpseo_title', true);
    if (empty($yoast_title)) {
      $yoast_title = get_the_title(); // Fallback to standard WP title
    }
    echo $yoast_title; ?>
  </title>

  <?php wp_head() ?>
</head>

<body>

  <header class="header">
    <div class="container">
      Hello I'm header
    </div>
    <div>
      <button class="header__burger">🍔</button>
    </div>
  </header>

  <!-- MobileMenu -->
  <div class="mobile-menu">
    <div class="container">
      <button class="mobile-menu__close">X</button>
      <div class="mobile-menu__inner">
        Hello I'm mobile menu
      </div>
    </div>
  </div>


  <main class="main">
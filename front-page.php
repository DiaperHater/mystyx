<?php
global $theme_helper;
get_header();
?>
<section>
  <div class="container">
  <h2 class="text-2xl text-yellow-500 font-black mb-4">
    Hello I'm front page
  </h2>
  </div>
  <div>
    <?php get_template_part('template-parts/icon', null, []) ?>
  </div>
</section>
<div id="app-root">React APP Root</div>
<?php get_footer();
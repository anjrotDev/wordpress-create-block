<?php

$number_of_posts = isset($attributes['numberOfPosts']) ? $attributes['numberOfPosts'] : 3;

$args = array(
    'post_type'      => 'post',
    'posts_per_page' => $number_of_posts,
    'post_status'    => 'publish',
);

$query = new WP_Query( $args );

?>
<div <?php echo get_block_wrapper_attributes(); ?>>
	<?php if ( $query->have_posts() ) : ?>
    <?php while ( $query->have_posts() ) : $query->the_post(); ?>
			<article class="card-post">
        <?php if ( has_post_thumbnail() ) : ?>
					<?php the_post_thumbnail('large', array('class' => 'img-card')); ?>
        <?php else : ?>
					<div class="img-card" style="background: #e2e8f0;"></div>
        <?php endif ; ?>
					<div class="card-content">
						<div class="meta-card">
							<div class="autor-card">
								<?php echo get_avatar( get_the_author_meta( 'ID' ), 24, '', '', array( 'class' => 'avatar' ) ); ?>
                <span><?php echo esc_html( get_the_author() ); ?></span>								
							</div>
							<span class="card-date"><?php echo get_the_date(); ?></span>
						</div>
						<h3><?php the_title(); ?></h3>

						<div class="card-excerpt"><?php the_excerpt(); ?></div>

						<a class="link-card" href="<?php the_permalink(); ?>" >Leer más</a>
					</div>
			</article>
    <?php endwhile; ?>
    <?php wp_reset_postdata(); ?>
	<?php else : ?>
		<p>No hay entradas publicadas </p>
	<?php endif ; ?>
</div>


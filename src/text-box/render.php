<?php

$message = isset($attributes['message']) ? $attributes['message'] : ""

?>
<div <?php echo get_block_wrapper_attributes(); ?>>
	<p><?php echo wp_kses_post($message)?></p>
</div>


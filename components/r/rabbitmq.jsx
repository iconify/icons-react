import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.xs25c14ta {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M40.052 20.295h-11.63a1.05 1.05 0 0 1-1.052-1.053V7.122a1.62 1.62 0 0 0-1.616-1.625H21.59a1.62 1.62 0 0 0-1.627 1.614v12.05a1.13 1.13 0 0 1-1.128 1.135h-.005l-3.813.014c-.63 0-1.148-.506-1.135-1.135l.027-12.05a1.62 1.62 0 0 0-1.615-1.626H8.128a1.62 1.62 0 0 0-1.627 1.617v33.939a1.45 1.45 0 0 0 1.45 1.448h32.1a1.45 1.45 0 0 0 1.447-1.45v-19.31a1.44 1.44 0 0 0-1.428-1.446h-.02zM34.6 33.025a1.89 1.89 0 0 1-1.887 1.886h-3.28a1.89 1.89 0 0 1-1.886-1.886v-3.279a1.893 1.893 0 0 1 1.886-1.886h3.28a1.893 1.893 0 0 1 1.887 1.886z");
}
</style><path class="xs25c14ta"/>`,
		"fallback": "arcticons:rabbitmq",
	});
}

export default Component;

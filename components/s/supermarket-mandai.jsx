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
		"content": `<style>.nf5ce6b2z {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M13.481 38.5h-8.98v-30h25.89m4.11 8.75V38.5H20.18");
}

.p_b0y85ep {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M33.924 8.123c-3.09-.121-6.224.922-8.646 3.162c-2.123 1.962-3.212 4.57-3.57 7.256c-2.707.148-5.392 1.028-7.514 2.99c-4.845 4.48-5.146 12.175-.667 17.02a4.5 4.5 0 0 0 6.358.25a4.5 4.5 0 0 0 .25-6.36c-1.177-1.273-1.106-3.123.168-4.3c1.273-1.177 3.127-1.106 4.306.168a4.5 4.5 0 0 0 6.608-6.11c-1.178-1.275-1.104-3.127.17-4.304c1.273-1.177 3.123-1.106 4.3.168a4.5 4.5 0 0 0 6.36.25a4.5 4.5 0 0 0 .248-6.36c-2.24-2.422-5.282-3.708-8.371-3.83");
}
</style><path class="nf5ce6b2z"/><path class="p_b0y85ep"/>`,
		"fallback": "arcticons:supermarket-mandai",
	});
}

export default Component;

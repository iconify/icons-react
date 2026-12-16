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
		"content": `<style>.napqo3b_a {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M4.5 17.13h39v13.278l-19.474 5.218L4.52 30.4z");
}
</style><path class="napqo3b_a"/>`,
		"fallback": "arcticons:exodus-90",
	});
}

export default Component;

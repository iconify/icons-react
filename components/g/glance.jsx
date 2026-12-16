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
		"content": `<style>.u0gckhwnu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M8.5 5.5h11c1.662 0 3 1.338 3 3v31c0 1.662-1.338 3-3 3h-11c-1.662 0-3-1.338-3-3v-31c0-1.662 1.338-3 3-3m20 0h11c1.662 0 3 1.338 3 3v11c0 1.662-1.338 3-3 3h-11c-1.662 0-3-1.338-3-3v-11c0-1.662 1.338-3 3-3m0 20h11c1.662 0 3 1.338 3 3v11c0 1.662-1.338 3-3 3h-11c-1.662 0-3-1.338-3-3v-11c0-1.662 1.338-3 3-3m9.75-15.75l-8.5 8.5m8.5-8.5v7.5m0-7.5h-7.5");
}
</style><path class="u0gckhwnu"/>`,
		"fallback": "arcticons:glance",
	});
}

export default Component;

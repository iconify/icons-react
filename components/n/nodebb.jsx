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
		"content": `<style>.jaxm04b7y {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M14.5 21.5H20V15h-5.5c-4.5 0-4.5 6.5 0 6.5m-1 11.5H18c1 0 2-1 2-2v-5h-6.5c-4.5 0-4.5 7 0 7m20-11.5H28V15h5.5c4.5 0 4.5 6.5 0 6.5m1 11.5H30c-1 0-2-1-2-2v-5h6.5c4.5 0 4.5 7 0 7");
}

.tzok2c26j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 11.5H14c-9 0-10 8-5 12m15 13H12.5c-8-.5-11-9.5-3.5-13m15-12h10c9 0 10 8 5 12m-15 13h11.5c8-.5 11-9.5 3.5-13m-15-12v25");
}
</style><path class="tzok2c26j"/><path class="jaxm04b7y"/>`,
		"fallback": "arcticons:nodebb",
	});
}

export default Component;

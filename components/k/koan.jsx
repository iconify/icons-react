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
		"content": `<style>.m95y-4bom {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.828 28.837c5.061-9.695 12.965-16.694 19.914-22.96M9.828 28.837c10.957-.953 21.834.054 32.672 1.962");
}

.tjshu4bni {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m5.5 17.96l.358 1.823l9.792 22.34");
}
</style><path class="tjshu4bni"/><path class="m95y-4bom"/>`,
		"fallback": "arcticons:koan",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.hb5v-4e0i {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m3 9l6-6m2 10l6-6m-2 14l6-6M5 3h4v4m4 0h4v4m0 4h4v4");
}
</style><path class="hb5v-4e0i"/>`,
		"fallback": "coolicons:parallel-duotone-sharp",
	});
}

export default Component;

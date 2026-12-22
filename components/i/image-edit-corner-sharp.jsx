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
		"content": `<style>.ttwn8cbeh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 21H3V3h18v7.535M3 16l5-5l3.672 3.672M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m2 13v-3l4-4l3 3l-4 4Z");
}
</style><path class="ttwn8cbeh"/>`,
		"fallback": "coolicons:image-edit-corner-sharp",
	});
}

export default Component;

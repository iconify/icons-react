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
		"content": `<style>.ffn4bfb6d {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 5a2 2 0 1 1 3.999-.001A2 2 0 0 1 5 5M3 17h5l9-9h4v4h-2l-9 9H3Z");
}

.ft5dv1b6b {
  fill: none;
}

.rkk09gwyj {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 17h5l9-9h4v4h-2l-9 9H3zM5 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0m2 5v3");
}
</style><g class="ft5dv1b6b"><path class="ffn4bfb6d"/><path class="rkk09gwyj"/></g>`,
		"fallback": "coolicons:escalator-duotone-sharp",
	});
}

export default Component;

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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rakv4h9-o {
  d: path("M3 7L7 7M18 18L18 22L6 22L6 7L7 7M1.7071 1.7071L22.2929 22.2929");
}

.zeb1lrp6m {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 19L19 22C19 22.5523 18.5523 23 18 23L6 23C5.4477 23 5 22.5523 5 22L5 6L6 6ZM9.6569 6L21 6L21 8L19 8L19 15.3431ZM15 3L9 3L9 1L15 1Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="zeb1lrp6m"/><path class="rakv4h9-o"/></g>`,
		"fallback": "keyline-icons:bin-off-sharp-two-tone",
	});
}

export default Component;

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
		"content": `<style>.b7goy4f3r {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8 8v1a4 4 0 1 0 8 0V8M4 21c0-2.21 3.582-4 8-4s8 1.79 8 4M12 3l8 3l-8 3l-8-3zm8 3v5");
}

.ft5dv1b6b {
  fill: none;
}

.m7yomqn1h {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m20 6l-4 1.5V9a4 4 0 0 1-8 0V7.5L4 6l8-3Zm0 15H4c0-2.209 3.582-4 8-4s8 1.791 8 4");
}
</style><g class="ft5dv1b6b"><path class="m7yomqn1h"/><path class="b7goy4f3r"/></g>`,
		"fallback": "coolicons:user-graduate-duotone-sharp",
	});
}

export default Component;

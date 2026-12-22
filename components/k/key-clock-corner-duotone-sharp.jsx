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
		"content": `<style>.df6-yhbwt {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8 9a2.828 2.828 0 1 0-4 4a2.828 2.828 0 0 0 4-4m0 0l6-6m-2.128 2.129l2 2M13 4l2 2m-1 12a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4-1v1h1");
}

.ft5dv1b6b {
  fill: none;
}

.v4uh8ab0w {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M8 9a2.828 2.828 0 1 1-4 4a2.828 2.828 0 1 1 4-4");
}
</style><g class="ft5dv1b6b"><path class="v4uh8ab0w"/><path class="df6-yhbwt"/></g>`,
		"fallback": "coolicons:key-clock-corner-duotone-sharp",
	});
}

export default Component;

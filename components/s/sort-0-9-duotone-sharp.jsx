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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.h98urwblt {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 6v2a2 2 0 1 1-4 0V6a2 2 0 1 1 4 0m-2 12a2 2 0 1 1-.001-3.999A2 2 0 0 1 17 18");
}

.ng_7kdb-a {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m4 17l3 3l3-3m-3 3V4m8 2a2 2 0 1 1 4 0v2a2 2 0 1 1-4 0Zm0 10a2 2 0 1 0 4 0a2 2 0 0 0-4 0m4 0a5 5 0 0 1-2 4");
}
</style><g class="ft5dv1b6b"><path class="h98urwblt"/><path class="ng_7kdb-a"/></g>`,
		"fallback": "coolicons:sort-0-9-duotone-sharp",
	});
}

export default Component;

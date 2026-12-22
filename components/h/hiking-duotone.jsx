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

.ief4d2bui {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 9H8a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3zm0 5l2 3v4m-2-7l-3 7m3-11l3 3h3m0-3v11M13 5a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}

.s0x4m8b0n {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M8 9h3v5H8a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1");
}
</style><g class="ft5dv1b6b"><path class="s0x4m8b0n"/><path class="ief4d2bui"/></g>`,
		"fallback": "coolicons:hiking-duotone",
	});
}

export default Component;

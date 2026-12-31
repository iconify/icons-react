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

.qah-5vfjd {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Zm0 9h16m-5-4l-3-3l-3 3");
}

.xy6grih0p {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 15v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3Z");
}
</style><g class="ft5dv1b6b"><path class="xy6grih0p"/><path class="qah-5vfjd"/></g>`,
		"fallback": "coolicons:panel-bottom-open-duotone",
	});
}

export default Component;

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

.knxuqaczw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2m-7 9v5H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h9.12a4 4 0 0 0-.12 1");
}

.us93lzmqh {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 4h7a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm2 16H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h9M7 7zm0 10zm11-2v3m0 3h.01");
}
</style><g class="ft5dv1b6b"><path class="knxuqaczw"/><path class="us93lzmqh"/></g>`,
		"fallback": "coolicons:server-warning-corner-duotone",
	});
}

export default Component;

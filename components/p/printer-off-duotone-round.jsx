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

.lae2oq9zz {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6 17a3 3 0 0 1-3-3v-3a4 4 0 0 1 4-4m6 0h4a4 4 0 0 1 4 4v3a3 3 0 0 1-.129.871M9.101 3.101q.435-.1.899-.101h4a4 4 0 0 1 4 4m0 11a3 3 0 0 1-3 3H9a3 3 0 0 1 0-6h6M2 2l20 20");
}

.r6fuadbfl {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M17 17H6a3 3 0 0 1-3-3v-3a4 4 0 0 1 4-4ZM13 7h4a4 4 0 0 1 4 4v3q0 .445-.129.871Z");
}
</style><g class="ft5dv1b6b"><path class="r6fuadbfl"/><path class="lae2oq9zz"/></g>`,
		"fallback": "coolicons:printer-off-duotone-round",
	});
}

export default Component;

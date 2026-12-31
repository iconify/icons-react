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

.oga2uackn {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 5h18v14H3Zm3 4v6m4-6v6m-4-3h4m4-3v6m0-6h1a3 3 0 0 1 0 6h-1");
}

.q-vq7u6zb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 5h18v14H3Z");
}
</style><g class="ft5dv1b6b"><path class="q-vq7u6zb"/><path class="oga2uackn"/></g>`,
		"fallback": "coolicons:badge-hd-duotone-sharp",
	});
}

export default Component;

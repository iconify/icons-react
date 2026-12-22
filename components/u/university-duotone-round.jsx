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

.hwo8zdbdq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m20 6l-7.298 2.737a2 2 0 0 1-1.404 0L4 6l7.298-2.737a2 2 0 0 1 1.404 0Z");
}

.mnneanb4o {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m20 6l-7.298 2.737a2 2 0 0 1-1.404 0L4 6l7.298-2.737a2 2 0 0 1 1.404 0zM3 21h18M20 6v3M6 12v5m4-5v5m4-5v5m4-5v5");
}
</style><g class="ft5dv1b6b"><path class="hwo8zdbdq"/><path class="mnneanb4o"/></g>`,
		"fallback": "coolicons:university-duotone-round",
	});
}

export default Component;

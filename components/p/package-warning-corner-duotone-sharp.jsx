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

.kio-ttrpc {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 8v12h10m6-8.874V8M4 8l2-4h12l2 4M4 8h16m-2 7v3m0 3h.01");
}

.ypziembin {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M6 4h12l2 4H4Z");
}
</style><g class="ft5dv1b6b"><path class="ypziembin"/><path class="kio-ttrpc"/></g>`,
		"fallback": "coolicons:package-warning-corner-duotone-sharp",
	});
}

export default Component;

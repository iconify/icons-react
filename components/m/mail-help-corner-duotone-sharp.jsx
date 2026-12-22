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

.q460_wsml {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.493 19H3V5h18v6M3 5l6 6h6l6-6m-5 11a2 2 0 1 1 2 2m0 3h.01");
}

.r_219ab5a {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 5h18v6h-6.328A6 6 0 0 0 12 15.936a3.8 3.8 0 0 0 .282 1.551l.211.529V19H3Z");
}
</style><g class="ft5dv1b6b"><path class="r_219ab5a"/><path class="q460_wsml"/></g>`,
		"fallback": "coolicons:mail-help-corner-duotone-sharp",
	});
}

export default Component;

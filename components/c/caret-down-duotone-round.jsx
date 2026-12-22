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

.n6sq3ipzg {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 10h3a.414.414 0 0 1 .293.707l-2.586 2.586a1 1 0 0 1-1.414 0l-2.586-2.586A.415.415 0 0 1 9 10Z");
}

.su25okxce {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 10h3c.369 0 .554.446.293.707l-2.586 2.586a1 1 0 0 1-1.414 0l-2.586-2.586A.414.414 0 0 1 9 10z");
}
</style><g class="ft5dv1b6b"><path class="n6sq3ipzg"/><path class="su25okxce"/></g>`,
		"fallback": "coolicons:caret-down-duotone-round",
	});
}

export default Component;

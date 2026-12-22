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

.s6snrybsi {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m18.91 10.376l-1.635.564a1 1 0 0 1-.326.06H15a4 4 0 0 0-4 4v6H4V10l8-7l7.569 6.623Z");
}

.zyvhccbmi {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 21H4V10l8-7l7.57 6.623M21 15l-6 6m0-6h.01M21 21h-.01");
}
</style><g class="ft5dv1b6b"><path class="s6snrybsi"/><path class="zyvhccbmi"/></g>`,
		"fallback": "coolicons:house-percent-corner-duotone-sharp",
	});
}

export default Component;

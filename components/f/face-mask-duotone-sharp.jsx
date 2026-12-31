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
		"content": `<style>.a6cynusys {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m6 6l5.368-1.79a2 2 0 0 1 1.264 0L18 6v7l-4.048 4.722a2.57 2.57 0 0 1-3.904 0L6 13zm3 3h6m-5 4h4M6 7H5c-1.1 0-2 .9-2 2v1c0 1.1.9 2 2 2h1m12-5h1c1.1 0 2 .9 2 2v1c0 1.1-.9 2-2 2h-1");
}

.ft5dv1b6b {
  fill: none;
}

.n2lbzu_6c {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m6 6l5.368-1.789c.41-.137.854-.137 1.264 0L18 6v7l-4.048 4.722a2.57 2.57 0 0 1-3.904 0L6 13Z");
}
</style><g class="ft5dv1b6b"><path class="n2lbzu_6c"/><path class="a6cynusys"/></g>`,
		"fallback": "coolicons:face-mask-duotone-sharp",
	});
}

export default Component;

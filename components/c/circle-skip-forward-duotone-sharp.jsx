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
		"content": `<style>.bpgu2fmut {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 21a9 9 0 0 1-9-9a9 9 0 0 1 9-9a9 9 0 0 1 9 9a9 9 0 0 1-9 9m0-9L8 9v6Z");
}

.ft5dv1b6b {
  fill: none;
}

.p1bp4jbxe {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m5-3l4 3l-4 3Zm8 0v6");
}
</style><g class="ft5dv1b6b"><path class="bpgu2fmut"/><path class="p1bp4jbxe"/></g>`,
		"fallback": "coolicons:circle-skip-forward-duotone-sharp",
	});
}

export default Component;

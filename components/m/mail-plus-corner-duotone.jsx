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

.ri8zacc7e {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4.535h-1A4 4 0 0 0 18.205 11h-.41a4 4 0 0 0-3.561 2.636a1 1 0 0 1-.599.599A4.003 4.003 0 0 0 11.12 19H5a2 2 0 0 1-2-2Z");
}

.w33qfuusy {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4.535M4 6l4 4c.64.64 1.36 1 2 1h4c.64 0 1.36-.36 2-1l4-4m-5 12h6m-3-3v6");
}
</style><g class="ft5dv1b6b"><path class="ri8zacc7e"/><path class="w33qfuusy"/></g>`,
		"fallback": "coolicons:mail-plus-corner-duotone",
	});
}

export default Component;

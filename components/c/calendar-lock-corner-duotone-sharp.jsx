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

.krpkpi_dj {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 21H4V5h16v4M4 9h16M8 3v2m8-2v2m-1 12h6v4h-6Zm1 0v-1a2 2 0 1 1 4 0v1");
}

.pclpj5bkn {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m20 9l-1 .012l-3.236 1.412a5.9 5.9 0 0 0-1.653.999a5.9 5.9 0 0 0-1.704 2.387a1 1 0 0 1-.227.345A4 4 0 0 0 11 17v4H4V5h16Z");
}
</style><g class="ft5dv1b6b"><path class="pclpj5bkn"/><path class="krpkpi_dj"/></g>`,
		"fallback": "coolicons:calendar-lock-corner-duotone-sharp",
	});
}

export default Component;

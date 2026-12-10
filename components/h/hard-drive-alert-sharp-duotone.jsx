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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.iim5n0iad {
  stroke-opacity: 0.4;
  d: path("M2 13L5 6L13 6");
}

.mt8fgcbbq {
  d: path("M19 1L19 5");
}

.muqgqpvpd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 17.5C19 18.3284 18.3284 19 17.5 19C16.6716 19 16 18.3284 16 17.5C16 16.6716 16.6716 16 17.5 16C18.3284 16 19 16.6716 19 17.5Z");
  stroke: none;
}

.pln_cgbsy {
  fill: currentColor;
  d: path("M20 8C20 8.5523 19.5523 9 19 9C18.4477 9 18 8.5523 18 8C18 7.4477 18.4477 7 19 7C19.5523 7 20 7.4477 20 8Z");
  stroke: none;
}

.q4dffb4-f {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M2 12L22 12C22.5523 12 23 12.4477 23 13L23 22C23 22.5523 22.5523 23 22 23L2 23C1.4477 23 1 22.5523 1 22L1 13C1 12.4477 1.4477 12 2 12ZM19 17.5C19 16.6716 18.3284 16 17.5 16C16.6716 16 16 16.6716 16 17.5C16 18.3284 16.6716 19 17.5 19C18.3284 19 19 18.3284 19 17.5Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="iim5n0iad"/><path class="muqgqpvpd"/><path clip-rule="evenodd" class="q4dffb4-f"/><path class="mt8fgcbbq"/><path class="pln_cgbsy"/></g>`,
		"fallback": "keyline-icons:hard-drive-alert-sharp-duotone",
	});
}

export default Component;

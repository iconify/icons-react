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

.muqgqpvpd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 17.5C19 18.3284 18.3284 19 17.5 19C16.6716 19 16 18.3284 16 17.5C16 16.6716 16.6716 16 17.5 16C18.3284 16 19 16.6716 19 17.5Z");
  stroke: none;
}

.q4dffb4-f {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M2 12L22 12C22.5523 12 23 12.4477 23 13L23 22C23 22.5523 22.5523 23 22 23L2 23C1.4477 23 1 22.5523 1 22L1 13C1 12.4477 1.4477 12 2 12ZM19 17.5C19 16.6716 18.3284 16 17.5 16C16.6716 16 16 16.6716 16 17.5C16 18.3284 16.6716 19 17.5 19C18.3284 19 19 18.3284 19 17.5Z");
  stroke: none;
}

.vnjyw_-1u {
  d: path("M15.7071 1.7071L16 2L22 8L22.2929 8.2929M22.2929 1.7071L22 2L16 8L15.7071 8.2929");
}
</style><g class="gp_8x1bzb"><path class="iim5n0iad"/><path class="muqgqpvpd"/><path clip-rule="evenodd" class="q4dffb4-f"/><path class="vnjyw_-1u"/></g>`,
		"fallback": "keyline-icons:hard-drive-x-sharp-duotone",
	});
}

export default Component;

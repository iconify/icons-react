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

.pd4f32_9n {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m12.014 13.344l-.014.005l-.773 3.302a4.01 4.01 0 0 0 .341 3.416A3.98 3.98 0 0 1 9 21H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v6.344Z");
}

.wwj0ixbvw {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.541 20.09A4 4 0 0 1 9 21H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v6.344M15 18l3 3l3-3m-3 3v-6");
}
</style><g class="ft5dv1b6b"><path class="pd4f32_9n"/><path class="wwj0ixbvw"/></g>`,
		"fallback": "coolicons:mobile-download-corner-duotone-round",
	});
}

export default Component;

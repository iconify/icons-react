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

.jfp2jnbgq {
  d: path("M3 7L3 3L7 3M9.5 3L14.5 3M17 3L21 3L21 7M21 9L21 11.75M14.5 21L9.5 21M3 11.75L3 9M7 21L3 21L3 18L9 12L13 16L17 13L21 17L21 21L17 21");
}

.tq1183nyb {
  fill: currentColor;
  d: path("M9.5 7.5C9.5 8.3285 8.8285 9 8 9C7.1716 9 6.5 8.3285 6.5 7.5C6.5 6.6716 7.1716 6 8 6C8.8285 6 9.5 6.6716 9.5 7.5Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="jfp2jnbgq"/><path class="tq1183nyb"/></g>`,
		"fallback": "keyline-icons:image-dashed-sharp-fill",
	});
}

export default Component;

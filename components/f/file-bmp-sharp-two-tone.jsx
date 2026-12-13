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
		"content": `<style>.cqtvjc9vb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.l4ro9vb6r {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1.75 22.25L1.75 15.25L3.754 15.25C4.7205 15.25 5.504 16.0335 5.504 17C5.504 17.9665 4.7205 18.75 3.754 18.75L1.75 18.75M3.754 18.75L4.154 18.75C5.1205 18.75 5.904 19.5335 5.904 20.5C5.904 21.4665 5.1205 22.25 4.154 22.25L1.75 22.25M9.404 23L9.404 15.25L12.0002 19.59L14.5963 15.25L14.5963 23M18.096 23L18.096 15.25L20.22 15.25C21.3411 15.25 22.25 16.1589 22.25 17.28C22.25 18.4011 21.3411 19.31 20.22 19.31L18.096 19.31");
}

.zn02t1n3o {
  d: path("M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8");
}
</style><g class="gp_8x1bzb"><path class="cqtvjc9vb"/><path class="zn02t1n3o"/><path class="l4ro9vb6r"/></g>`,
		"fallback": "keyline-icons:file-bmp-sharp-two-tone",
	});
}

export default Component;

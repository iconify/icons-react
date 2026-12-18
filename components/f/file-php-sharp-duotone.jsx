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

.mo007nbsk {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M2.75 23L2.75 15.25L4.553 15.25C5.6741 15.25 6.583 16.1589 6.583 17.28C6.583 18.4011 5.6741 19.31 4.553 19.31L2.75 19.31M10.083 14.5L10.083 23M13.9163 14.5L13.9163 23M10.083 18.75L13.9163 18.75M17.417 23L17.417 15.25L19.22 15.25C20.3411 15.25 21.25 16.1589 21.25 17.28C21.25 18.4011 20.3411 19.31 19.22 19.31L17.417 19.31");
}

.qo3g9rbnz {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 9L13 9ZM15 4.4142L15 7L17.5858 7Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="cqtvjc9vb"/><path clip-rule="evenodd" class="qo3g9rbnz"/><path class="mo007nbsk"/></g>`,
		"fallback": "keyline-icons:file-php-sharp-duotone",
	});
}

export default Component;

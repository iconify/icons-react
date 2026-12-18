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

.ipuswpxtr {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M10.2476 14.5L10.2476 20C10.2476 21.2426 9.2402 22.25 7.9976 22.25C6.7549 22.25 5.7476 21.2426 5.7476 20L5.7474 19.25M18.3094 16.6827L18.2476 16.533C17.9106 15.717 17.0096 15.25 15.9976 15.25C14.7596 15.25 13.7476 16.067 13.7476 17.117C13.7476 19.567 18.2476 17.933 18.2476 20.383C18.2476 21.433 17.2356 22.25 15.9976 22.25C14.9856 22.25 14.0856 21.783 13.7476 20.967L13.6854 20.8171");
}

.qo3g9rbnz {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 9L13 9ZM15 4.4142L15 7L17.5858 7Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="cqtvjc9vb"/><path clip-rule="evenodd" class="qo3g9rbnz"/><path class="ipuswpxtr"/></g>`,
		"fallback": "keyline-icons:file-js-sharp-duotone",
	});
}

export default Component;

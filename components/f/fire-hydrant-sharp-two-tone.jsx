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
		"content": `<style>.b30vlfbna {
  d: path("M12 1L12 5M7 10C7 7.2386 9.2386 5 12 5C14.7614 5 17 7.2386 17 10M4 10L20 10M7 10L7 22M17 10L17 22M3 22L21 22M7 15.5L3 15.5M3 13L3 18M17 15.5L21 15.5M21 13L21 18");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ou_dgkcyv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7.7574 5.7574C6.6727 6.842 6 8.3491 6 10L6 22C6 22.5523 6.4477 23 7 23L17 23C17.5523 23 18 22.5523 18 22L18 10C18 8.3491 17.3273 6.842 16.2426 5.7574C15.158 4.6727 13.6509 4 12 4C10.3491 4 8.842 4.6727 7.7574 5.7574Z");
  stroke: none;
}

.qym9mac4z {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13.5 15.5C13.5 16.3285 12.8285 17 12 17C11.1716 17 10.5 16.3285 10.5 15.5C10.5 14.6716 11.1716 14 12 14C12.8285 14 13.5 14.6716 13.5 15.5Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="ou_dgkcyv"/><path class="b30vlfbna"/><path clip-rule="evenodd" class="qym9mac4z"/></g>`,
		"fallback": "keyline-icons:fire-hydrant-sharp-two-tone",
	});
}

export default Component;

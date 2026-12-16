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
		"content": `<style>.d3az6pb8j {
  d: path("M2 5L8.5571 10.6204C8.7899 10.8199 8.7899 11.1801 8.5571 11.3796L2 17M18 19L11 19");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.nv_98_bps {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M18 4C20.7614 4 23 6.2386 23 9C23 11.7614 20.7614 14 18 14C15.2386 14 13 11.7614 13 9C13 6.2386 15.2386 4 18 4ZM18 7.5C17.1716 7.5 16.5 8.1716 16.5 9C16.5 9.8284 17.1716 10.5 18 10.5C18.8284 10.5 19.5 9.8284 19.5 9C19.5 8.1716 18.8284 7.5 18 7.5Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="d3az6pb8j"/><path clip-rule="evenodd" class="nv_98_bps"/></g>`,
		"fallback": "keyline-icons:terminal-record-fill",
	});
}

export default Component;

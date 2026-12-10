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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.nx_se2bof {
  fill: currentColor;
  d: path("M18 22C18 22.5523 17.5523 23 17 23C16.4477 23 16 22.5523 16 22C16 21.4477 16.4477 21 17 21C17.5523 21 18 21.4477 18 22Z");
  stroke: none;
}

.st0i66owd {
  d: path("M14 2L8 2C5.7909 2 4 3.7909 4 6L4 18C4 20.2091 5.7909 22 8 22L10 22M14 2L20 8L20 10M14 2L14 5C14 6.6569 15.3431 8 17 8L20 8M15.4 15.6C15.4 14.7164 16.1164 14 17 14C17.8836 14 18.6 14.7164 18.6 15.6C18.6 16.2459 18.2116 16.8285 17.6154 17.0769C17.2427 17.2322 17 17.5963 17 18");
}
</style><g class="nrj6p8qat"><path class="st0i66owd"/><path class="nx_se2bof"/></g>`,
		"fallback": "keyline-icons:file-question",
	});
}

export default Component;

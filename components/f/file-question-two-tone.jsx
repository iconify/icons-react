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
		"content": `<style>.mc5vgnbtv {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M18 22C18 22.5523 17.5523 23 17 23C16.4477 23 16 22.5523 16 22C16 21.4477 16.4477 21 17 21C17.5523 21 18 21.4477 18 22Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.st0i66owd {
  d: path("M14 2L8 2C5.7909 2 4 3.7909 4 6L4 18C4 20.2091 5.7909 22 8 22L10 22M14 2L20 8L20 10M14 2L14 5C14 6.6569 15.3431 8 17 8L20 8M15.4 15.6C15.4 14.7164 16.1164 14 17 14C17.8836 14 18.6 14.7164 18.6 15.6C18.6 16.2459 18.2116 16.8285 17.6154 17.0769C17.2427 17.2322 17 17.5963 17 18");
}

.ykxlmfbkb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 1C14.2652 1 14.5195 1.1054 14.707 1.293L20.707 7.293C20.8946 7.4805 21 7.7348 21 8L21 10C21 10.5523 20.5523 11 20 11L14 11C12.3431 11 11 12.3431 11 14L11 22C11 22.5523 10.5523 23 10 23L8 23C5.2386 23 3 20.7614 3 18L3 6C3 3.2386 5.2386 1 8 1L14 1Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="ykxlmfbkb"/><path class="st0i66owd"/><path clip-rule="evenodd" class="mc5vgnbtv"/></g>`,
		"fallback": "keyline-icons:file-question-two-tone",
	});
}

export default Component;

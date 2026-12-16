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
		"content": `<style>.cv0r6tbyi {
  d: path("M8 3L8 7M16 3L16 7");
}

.ektg5tbqs {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M6 4L18 4C20.2091 4 22 5.7909 22 8L22 9C22 9.5523 21.5523 10 21 10L13 10C11.3431 10 10 11.3431 10 13L10 21C10 21.5523 9.5523 22 9 22L6 22C3.7909 22 2 20.2091 2 18L2 8C2 5.7909 3.7909 4 6 4ZM17 12C19.7614 12 22 14.2386 22 17C22 19.7614 19.7614 22 17 22C14.2386 22 12 19.7614 12 17C12 14.2386 14.2386 12 17 12ZM17 15.5C16.1716 15.5 15.5 16.1716 15.5 17C15.5 17.8284 16.1716 18.5 17 18.5C17.8284 18.5 18.5 17.8284 18.5 17C18.5 16.1716 17.8284 15.5 17 15.5Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="ektg5tbqs"/><path class="cv0r6tbyi"/></g>`,
		"fallback": "keyline-icons:calendar-record-fill",
	});
}

export default Component;

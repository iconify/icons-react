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

.s5nkgebjs {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 6C2 3.7909 3.7909 2 6 2L18 2C20.2091 2 22 3.7909 22 6L22 18C22 20.2091 20.2091 22 18 22L6 22C3.7909 22 2 20.2091 2 18Z");
  stroke: none;
}

.v9184nb8c {
  d: path("M9.5 11.5L14.5 11.5C15.0523 11.5 15.5 11.9477 15.5 12.5L15.5 15.5C15.5 16.0523 15.0523 16.5 14.5 16.5L9.5 16.5C8.9477 16.5 8.5 16.0523 8.5 15.5L8.5 12.5C8.5 11.9477 8.9477 11.5 9.5 11.5ZM10 11.5L10 9.5C10 8.3954 10.8954 7.5 12 7.5C13.1046 7.5 14 8.3954 14 9.5L14 11.5");
}
</style><g class="nrj6p8qat"><path class="s5nkgebjs"/><path class="v9184nb8c"/></g>`,
		"fallback": "keyline-icons:square-lock-duotone",
	});
}

export default Component;

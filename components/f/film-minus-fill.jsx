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
		"content": `<style>.cc6771bfj {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M8 11.0001L20 11C20.5523 11 21 11.4477 21 12L21 18C21 20.2091 19.2091 22 17 22L5 22C2.7909 22 1 20.2091 1 18L1 6C1 3.7909 2.7909 2 5 2L9 2.0001C9.5497 2.0001 9.9958 2.4435 10 2.9922L10 3.0079C9.9958 3.554 9.5539 3.9959 9.0078 4.0001L8 4.0001ZM8 13L8 20L14 20L14 13ZM3.5 6.5C3.2239 6.5 3 6.7239 3 7L3 8C3 8.2761 3.2239 8.5 3.5 8.5L5.5 8.5C5.7761 8.5 6 8.2761 6 8L6 7C6 6.7239 5.7761 6.5 5.5 6.5ZM3.5 11C3.2239 11 3 11.2239 3 11.5L3 12.5C3 12.7761 3.2239 13 3.5 13L5.5 13C5.7761 13 6 12.7761 6 12.5L6 11.5C6 11.2239 5.7761 11 5.5 11ZM3.5 15.5C3.2239 15.5 3 15.7239 3 16L3 17C3 17.2761 3.2239 17.5 3.5 17.5L5.5 17.5C5.7761 17.5 6 17.2761 6 17L6 16C6 15.7239 5.7761 15.5 5.5 15.5ZM16.5 15.5C16.2239 15.5 16 15.7239 16 16L16 17C16 17.2761 16.2239 17.5 16.5 17.5L18.5 17.5C18.7761 17.5 19 17.2761 19 17L19 16C19 15.7239 18.7761 15.5 18.5 15.5Z");
  stroke: none;
}

.l12_cmb5r {
  d: path("M16 4L22 4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="cc6771bfj"/><path class="l12_cmb5r"/></g>`,
		"fallback": "keyline-icons:film-minus-fill",
	});
}

export default Component;

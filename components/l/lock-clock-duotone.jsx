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
		"content": `<style>.b7idkeo_c {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M16.5 11C19.5376 11 22 13.4624 22 16.5C22 19.5376 19.5376 22 16.5 22C13.4624 22 11 19.5376 11 16.5C11 13.4624 13.4624 11 16.5 11ZM15 17L15 15.1C15 14.5477 15.4477 14.1 16 14.1C16.5523 14.1 17 14.5477 17 15.1L17 16L17.9 16C18.4523 16 18.9 16.4477 18.9 17C18.9 17.5523 18.4523 18 17.9 18L16 18C15.4477 18 15 17.5523 15 17Z");
  stroke: none;
}

.dii5x0b3z {
  stroke-opacity: 0.4;
  d: path("M5.5 10L5.5 6.5C5.5 4.0147 7.5147 2 10 2C12.4853 2 14.5 4.0147 14.5 6.5L14.5 7M9.5 10L5 10C3.3431 10 2 11.3431 2 13L2 19C2 20.6569 3.3431 22 5 22L8.5 22");
}

.iatzvjbwt {
  d: path("M22 16.5C22 19.5376 19.5376 22 16.5 22C13.4624 22 11 19.5376 11 16.5C11 13.4624 13.4624 11 16.5 11C19.5376 11 22 13.4624 22 16.5Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="dii5x0b3z"/><path clip-rule="evenodd" class="b7idkeo_c"/><path class="iatzvjbwt"/></g>`,
		"fallback": "keyline-icons:lock-clock-duotone",
	});
}

export default Component;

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
		"content": `<style>.gij43bcly {
  fill: currentColor;
  d: path("M21.0848 9.5397L17.1523 4.8207C16.8678 4.4793 16.4444 4.281 16 4.281C15.5556 4.281 15.1322 4.4793 14.8477 4.8207L10.9153 9.5396C10.7996 9.6784 10.7121 9.8347 10.6539 10L10 10C9.4477 10 9 10.4477 9 11C9 11.5523 9.4477 12 10 12L22 12C22.5523 12 23 11.5523 23 11C23 10.4477 22.5523 10 22 10L21.3461 10C21.2879 9.8347 21.2004 9.6784 21.0848 9.5397Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.s9cc_rbjf {
  d: path("M5 22L5 7.4C5 4.4177 7.4177 2 10.4 2C13.1075 2 16 2.6668 16 5M2 22L8 22M11.6 11L12.8392 17.1961C12.9327 17.6635 13.3431 18 13.8198 18L18.1802 18C18.6569 18 19.0673 17.6635 19.1608 17.1961L20.4 11M16 18L16 20.4");
}
</style><g class="nrj6p8qat"><path class="gij43bcly"/><path class="s9cc_rbjf"/></g>`,
		"fallback": "keyline-icons:lamp-street-fill",
	});
}

export default Component;

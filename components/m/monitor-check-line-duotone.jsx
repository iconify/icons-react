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
		"content": `<style>.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.kuz3nacza {
  d: path("M9.69922 7.60005L11.2992 9.20005L14.2992 5.80005");
}

.n-dghfr5u {
  d: path("M16 22H8M12 17V22M21.9827 13H2.01562M8 17H16C18.8284 17 20.2426 17 21.1213 16.1213C22 15.2426 22 13.8284 22 11V10C22 6.2288 22 4.3431 20.8284 3.1716C19.6569 2 17.7712 2 14 2H10C6.2288 2 4.3431 2 3.1716 3.1716C2 4.3431 2 6.2288 2 10V11C2 13.8284 2 15.2426 2.8787 16.1213C3.7574 17 5.1716 17 8 17Z");
  opacity: var(--svg-opacity--0-5, 0.5);
}
</style><g class="hntgybcog"><path class="n-dghfr5u"/><path class="kuz3nacza"/></g>`,
		"fallback": "solar:monitor-check-line-duotone",
	});
}

export default Component;

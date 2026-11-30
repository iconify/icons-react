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
		"content": `<style>.a2ttjmbvu {
  d: path("M13.9456 16H7.8978C6.9678 16 6.5028 16 6.1213 16.1022C5.086 16.3796 4.2774 17.1883 4 18.2235");
}

.db1gkzb1b {
  d: path("M20 15.05V8C20 5.1716 20 3.7574 19.1213 2.8787C18.2426 2 16.8284 2 14 2H10C7.1716 2 5.7574 2 4.8787 2.8787C4 3.7574 4 5.1716 4 8V16C4 18.8284 4 20.2426 4.8787 21.1213C5.7574 22 7.1716 22 10 22H13.05");
}

.fx38fz2eg {
  d: path("M8 10.5H13");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.k7by386ms {
  d: path("M16.2002 18.2L20.0002 22");
}

.r5ced0b5b {
  d: path("M20.0002 18.2L16.2002 22");
}

.t-007b-3c {
  d: path("M8 7H16");
}
</style><g class="hntgybcog"><path class="db1gkzb1b"/><path class="a2ttjmbvu"/><path class="t-007b-3c"/><path class="fx38fz2eg"/><path class="k7by386ms"/><path class="r5ced0b5b"/></g>`,
		"fallback": "solar:book-x-linear",
	});
}

export default Component;

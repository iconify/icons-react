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
		"content": `<style>.bqz6g8bay {
  d: path("M20 15.4V12");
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

.mm89-227h {
  d: path("M15.5 20.35L17.1 21.95L20 18.55");
}

.sux1zl2lw {
  d: path("M18.1507 16H7.8978C6.9678 16 6.5028 16 6.1213 16.1022C5.086 16.3796 4.2774 17.1883 4 18.2235");
}

.t-007b-3c {
  d: path("M8 7H16");
}

.wchgk1h3j {
  d: path("M10 22C7.1716 22 5.7574 22 4.8787 21.1213C4 20.2426 4 18.8284 4 16V8C4 5.1716 4 3.7574 4.8787 2.8787C5.7574 2 7.1716 2 10 2H14C16.8284 2 18.2426 2 19.1213 2.8787C20 3.7574 20 5.1716 20 8");
}
</style><g class="hntgybcog"><path class="sux1zl2lw"/><path class="t-007b-3c"/><path class="fx38fz2eg"/><path class="wchgk1h3j"/><path class="bqz6g8bay"/><path class="mm89-227h"/></g>`,
		"fallback": "solar:book-check-broken",
	});
}

export default Component;

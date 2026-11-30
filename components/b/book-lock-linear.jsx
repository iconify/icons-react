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
		"content": `<style>.ae8afacvb {
  d: path("M13.7728 16H7.8978C6.9678 16 6.5028 16 6.1213 16.1022C5.086 16.3796 4.2774 17.1883 4 18.2235");
}

.af-18qalp {
  d: path("M16.9627 21.9541H19.2372C20.0414 21.9541 20.4434 21.9541 20.6933 21.7043C20.9431 21.4544 20.9431 21.0524 20.9431 20.2481C20.9431 19.444 20.9431 19.0419 20.6933 18.7921C20.4434 18.5423 20.0414 18.5423 19.2372 18.5423H16.9627C16.1585 18.5423 15.7564 18.5423 15.5066 18.7921C15.2568 19.0419 15.2568 19.444 15.2568 20.2481C15.2568 21.0524 15.2568 21.4544 15.5066 21.7043C15.7564 21.9541 16.1585 21.9541 16.9627 21.9541Z");
}

.c4ybvsbom {
  d: path("M16.3945 18.5421V17.9734C16.3945 17.0313 17.1583 16.2675 18.1005 16.2675C19.0426 16.2675 19.8064 17.0313 19.8064 17.9734V18.5421");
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

.t-007b-3c {
  d: path("M8 7H16");
}

.y6_olebhu {
  d: path("M20 13.6145V8C20 5.1716 20 3.7574 19.1213 2.8787C18.2426 2 16.8284 2 14 2H10C7.1716 2 5.7574 2 4.8787 2.8787C4 3.7574 4 5.1716 4 8V16C4 18.8284 4 20.2426 4.8787 21.1213C5.7574 22 7.1716 22 10 22H12.3385");
}
</style><g class="hntgybcog"><path class="y6_olebhu"/><path class="ae8afacvb"/><path class="t-007b-3c"/><path class="fx38fz2eg"/><path class="af-18qalp"/><path class="c4ybvsbom"/></g>`,
		"fallback": "solar:book-lock-linear",
	});
}

export default Component;

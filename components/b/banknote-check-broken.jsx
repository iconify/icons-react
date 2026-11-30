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
		"content": `<style>.caav1q09f {
  d: path("M18.5 11.5V9");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.i46k68_po {
  d: path("M12 9C13.6569 9 15 10.3431 15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9Z");
}

.l_syprbxa {
  d: path("M5.5 12.5V15");
}

.o83emk9-q {
  d: path("M17.5 17.35L19.1 18.95L22 15.55");
}

.pjd9iuvwf {
  d: path("M5.5 9V10");
}

.ue61j4ldb {
  d: path("M15 5H9C6.1911 5 4.7866 5 3.7777 5.6741C3.341 5.966 2.966 6.341 2.6741 6.7777C2 7.7866 2 9.1911 2 12C2 14.8089 2 16.2134 2.6741 17.2223C2.966 17.659 3.341 18.034 3.7777 18.3259C4.1247 18.5577 4.5184 18.7098 5 18.8096");
}

.vld77zogk {
  d: path("M21.9999 12.4C22 12.2699 22 12.1366 22 12C22 9.1911 22 7.7866 21.3259 6.7777C21.034 6.341 20.659 5.966 20.2223 5.6741C19.8753 5.4423 19.4816 5.2902 19 5.1904");
}

.vmg1ocb8m {
  d: path("M9 19H14.8167");
}
</style><g class="hntgybcog"><path class="ue61j4ldb"/><path class="vmg1ocb8m"/><path class="vld77zogk"/><path class="i46k68_po"/><path class="caav1q09f"/><path class="pjd9iuvwf"/><path class="l_syprbxa"/><path class="o83emk9-q"/></g>`,
		"fallback": "solar:banknote-check-broken",
	});
}

export default Component;

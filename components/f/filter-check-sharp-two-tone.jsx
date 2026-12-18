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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rymtzkbkj {
  d: path("M2 3L20 3L13 11.5001L13 19L9 21L9 11.5001L2 3ZM16.7071 15.7071L17 16L18.6667 17.6667L22 14.3333L22.2929 14.0404");
}

.ss2cevb1f {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 2L20 2C20.8451 2 21.3092 2.9833 20.7719 3.6357L14 11.8589L14 19C14 19.3788 13.786 19.725 13.4472 19.8944L9.4472 21.8944C8.7823 22.2269 8 21.7434 8 21L8 11.8589L1.2281 3.6357C0.9821 3.337 0.9305 2.9232 1.0956 2.5732C1.2608 2.2233 1.613 2 2 2Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="ss2cevb1f"/><path class="rymtzkbkj"/></g>`,
		"fallback": "keyline-icons:filter-check-sharp-two-tone",
	});
}

export default Component;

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
		"content": `<style>.aipqisbxo {
  d: path("M8 17H16C18.8284 17 20.2426 17 21.1213 16.1213C22 15.2426 22 13.8284 22 11V10C22 6.2288 22 4.3431 20.8284 3.1716C19.6569 2 17.7712 2 14 2H10C6.2288 2 4.3431 2 3.1716 3.1716C2 4.3431 2 6.2288 2 10V11C2 13.8284 2 15.2426 2.8787 16.1213C3.7574 17 5.1716 17 8 17Z");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.kuz3nacza {
  d: path("M9.69922 7.60005L11.2992 9.20005L14.2992 5.80005");
}

.kva043bzk {
  d: path("M16 22H8");
}

.s55wlsb-u {
  d: path("M21.9827 13H2.01562");
}

.w9gt9bbvf {
  d: path("M12 17V22");
}
</style><g class="hntgybcog"><path class="kuz3nacza"/><path class="aipqisbxo"/><path class="kva043bzk"/><path class="w9gt9bbvf"/><path class="s55wlsb-u"/></g>`,
		"fallback": "solar:monitor-check-linear",
	});
}

export default Component;

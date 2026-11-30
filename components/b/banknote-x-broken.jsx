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

.csdltacfv {
  d: path("M22.0002 15.2L18.2002 19");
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

.lrhbfab8o {
  d: path("M18.2002 15.2L22.0002 19");
}

.pjd9iuvwf {
  d: path("M5.5 9V10");
}

.sld_0hbqn {
  d: path("M9 19H15C15.0167 19 15.0334 19 15.05 19");
}

.tb58ow5kx {
  d: path("M22 12.05C22 12.0334 22 12.0167 22 12C22 9.1911 22 7.7866 21.3259 6.7777C21.034 6.341 20.659 5.966 20.2223 5.6741C19.8753 5.4423 19.4816 5.2902 19 5.1904");
}

.ue61j4ldb {
  d: path("M15 5H9C6.1911 5 4.7866 5 3.7777 5.6741C3.341 5.966 2.966 6.341 2.6741 6.7777C2 7.7866 2 9.1911 2 12C2 14.8089 2 16.2134 2.6741 17.2223C2.966 17.659 3.341 18.034 3.7777 18.3259C4.1247 18.5577 4.5184 18.7098 5 18.8096");
}
</style><g class="hntgybcog"><path class="ue61j4ldb"/><path class="sld_0hbqn"/><path class="tb58ow5kx"/><path class="i46k68_po"/><path class="caav1q09f"/><path class="pjd9iuvwf"/><path class="l_syprbxa"/><path class="lrhbfab8o"/><path class="csdltacfv"/></g>`,
		"fallback": "solar:banknote-x-broken",
	});
}

export default Component;

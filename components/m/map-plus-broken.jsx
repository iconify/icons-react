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
		"content": `<style>.b_qz702eh {
  d: path("M9 13V6.6571");
}

.dhcr9skbq {
  d: path("M9 20.6571V17");
}

.gq9z0wv6h {
  d: path("M13.7349 17.8567C13.4815 18.0123 13.1882 18.2078 12.824 18.4506L11.4417 19.3722C10.2426 20.1716 9.6431 20.5712 8.9549 20.6634C8.2667 20.7556 7.5832 20.5277 6.2161 20.072L5.0513 19.6838C4.0613 19.3537 3.5663 19.1887 3.2831 18.7959C3.0151 18.424 3.0008 17.9365 3 17");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.meljz3b0b {
  d: path("M16.7998 18.5832H20.9998");
}

.nmn8vjbuu {
  d: path("M21 7.16231C21 6.11871 21 5.59691 20.7169 5.20411C20.4337 4.81121 19.9387 4.64621 18.9487 4.31621L17.7839 3.92801L17.7831 3.92773C16.4165 3.47221 15.7332 3.24443 15.0451 3.33661C14.3571 3.42869 13.7577 3.82823 12.5591 4.62716L12.5583 4.62771L11.176 5.54931C10.2399 6.17341 9.7719 6.48541 9.2469 6.60951C9.054 6.65511 8.8571 6.68141 8.6591 6.68821C8.12008 6.7066 7.58666 6.52883 6.52008 6.17337L6.519 6.17301C5.1211 5.70701 4.4221 5.47401 3.8903 5.71061C3.7015 5.79461 3.532 5.91681 3.3926 6.06931C3 6.49901 3 7.23581 3 8.70941V12.7735");
}

.qvpzctb2p {
  d: path("M18.9004 16.4832V20.6832");
}

.s5wskebpd {
  d: path("M15 11V15.9981");
}

.ssb0nhbgm {
  d: path("M15 3.34338V6.99998");
}

.ta7fp8b_m {
  d: path("M21 11V14.1353");
}
</style><g class="hntgybcog"><path class="nmn8vjbuu"/><path class="ta7fp8b_m"/><path class="gq9z0wv6h"/><path class="ssb0nhbgm"/><path class="s5wskebpd"/><path class="dhcr9skbq"/><path class="b_qz702eh"/><path class="meljz3b0b"/><path class="qvpzctb2p"/></g>`,
		"fallback": "solar:map-plus-broken",
	});
}

export default Component;

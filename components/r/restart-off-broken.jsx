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
		"content": `<style>.ayo73pbzj {
  d: path("M2 2L22 22");
}

.bhd7mwbzk {
  d: path("M18.364 8.05034L17.6568 7.34314");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.ke31wdb2j {
  d: path("M9.0265 5.57092C11.9079 4.41922 15.3237 5.01002 17.6569 7.34312");
}

.m0sthdcrk {
  d: path("M14.1213 8.05032H18.364V3.80762");
}

.odgde_d-p {
  d: path("M19.7285 10.9283C20.172 12.589 20.0722 14.3645 19.4291 15.9735");
}

.q0i37kbkp {
  d: path("M18.135 18.135C17.9847 18.3142 17.8253 18.4883 17.6568 18.6568C15.1798 21.1339 11.4825 21.647 8.5 20.1961");
}

.su-verb7h {
  d: path("M5.7537 17.9995C3.2332 14.8583 3.4296 10.2567 6.3431 7.34307C6.5116 7.17467 6.6858 7.01527 6.8649 6.86487");
}
</style><g class="hntgybcog"><path class="odgde_d-p"/><path class="q0i37kbkp"/><path class="bhd7mwbzk"/><path class="m0sthdcrk"/><path class="su-verb7h"/><path class="ke31wdb2j"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:restart-off-broken",
	});
}

export default Component;

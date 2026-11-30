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

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.j-tcet9sr {
  d: path("M18.364 3.80762V8.05032H14.1213");
}

.jtmz5o7lm {
  d: path("M18.364 8.05032L17.6569 7.34312C15.3237 5.01002 11.9079 4.41922 9.0265 5.57092");
}

.l36cz1uqj {
  d: path("M6.8649 6.86487C6.6858 7.01527 6.5116 7.17467 6.3431 7.34307C3.2189 10.4673 3.2189 15.5327 6.3431 18.6569C9.4673 21.7811 14.5327 21.7811 17.6569 18.6569C17.8254 18.4884 17.9848 18.3143 18.1351 18.1351");
}

.mdr24i8kz {
  d: path("M19.4291 15.9735C19.9355 14.7067 20.105 13.3365 19.9377 12.0005");
}
</style><g class="hntgybcog"><path class="jtmz5o7lm"/><path class="l36cz1uqj"/><path class="mdr24i8kz"/><path class="j-tcet9sr"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:restart-off-linear",
	});
}

export default Component;

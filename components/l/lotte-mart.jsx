import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cp5efmqai {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M25.004 30.983c4.694-7.324 4.173-19.53-1.318-19.53c-7.316 0-6.252 27.627 5.097 24.586c2.093-.561 4.518-3.265 4.977-4.977");
}

.mhsu2eb5t {
  cx: 18.589px;
  cy: 36.04px;
  r: 0.75px;
  fill: currentColor;
}

.r59-ckbuk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 2.5a10 10 0 0 0-7.07 2.93l-11.5 11.5c-3.904 3.906-3.904 10.236 0 14.141l11.5 11.5c3.905 3.904 10.235 3.904 14.14 0l11.5-11.5c3.904-3.905 3.904-10.235 0-14.14l-11.5-11.5A10 10 0 0 0 24 2.5");
}
</style><path class="r59-ckbuk"/><path class="cp5efmqai"/><circle class="mhsu2eb5t"/>`,
		"fallback": "arcticons:lotte-mart",
	});
}

export default Component;

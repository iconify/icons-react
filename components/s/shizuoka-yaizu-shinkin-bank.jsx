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
		"content": `<style>.axpl7qbof {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.602 2.998A21.5 21.5 0 0 0 24 2.5C12.126 2.5 2.5 12.126 2.5 24S12.126 45.5 24 45.5a21.5 21.5 0 0 0 18.941-11.326");
}

.bn3fm32hy {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.025 34.058A16.5 16.5 0 0 1 30.25 39c-9.113 0-16.5-7.387-16.5-16.5S21.137 6 30.25 6c2.522 0 5.01.578 7.274 1.69A16.5 16.5 0 0 0 25.75 2.75c-9.112 0-16.5 7.387-16.5 16.5a16.5 16.5 0 0 0 9.227 14.81");
}

.cgm6accop {
  cx: 43px;
  cy: 23.5px;
  r: 2.75px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.l2m_p0jwo {
  cx: 37.5px;
  cy: 15px;
  r: 4.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.oj7qgvbft {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.919 34.162a16 16 0 0 1-10.962-6.104l-3.522-.057a16 16 0 0 1-25.59-.291");
}

.rt95_rbnc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M18.409 34.027a16 16 0 0 1-2.66.223a16 16 0 0 1-12.935-6.583");
}

.wrp6cdc9x {
  cx: 38px;
  cy: 27.5px;
  r: 1.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><path class="rt95_rbnc"/><path class="bn3fm32hy"/><path class="oj7qgvbft"/><path class="axpl7qbof"/><circle class="l2m_p0jwo"/><circle class="cgm6accop"/><circle class="wrp6cdc9x"/>`,
		"fallback": "arcticons:shizuoka-yaizu-shinkin-bank",
	});
}

export default Component;

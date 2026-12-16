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
		"content": `<style>.c55d2bcml {
  cx: 25.75px;
  cy: 11.75px;
  r: 0.75px;
  fill: currentColor;
}

.g03i93bne {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.071 21.827c-.775 3.543-.873 5.128-.147 5.819c1.267 1.205 2.508-.52 2.294-1.316m-3.563-2.83h2.714m-3.106 1.75h2.714M7.5 9.5h12c-2.184 2.184-8.8 6.05-11.934 6.89");
}

.hdq5d2jgy {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 32.5h14V41c4.867-2.81 7.489-6.591 8-8.5");
}

.mukya3bnb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M19.467 16.89c-1.021-1.021-3.01-2.41-5.16-3.685M13.546 5.5v4m0 4.146V19.5M33 5.5v14m0-7.5c2 .584 3.94 1.41 5.987 3.457M30.5 11c0 3.598-3.877 8.367-7.867 8.367");
}

.tz7ozscly {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M11.5 32.5c0 4.006-2.962 7.246-6 9m2.5-13h7m13.5 0h14m-12 5.75h10m-5-7.75v16m0-5.5c-1.224 1.224-4.407 3.5-7 3.5m7-3.5c1.224 1.224 4.407 3.5 7 3.5");
}

.vv5hzybsw {
  cx: 22.25px;
  cy: 11.75px;
  r: 0.75px;
  fill: currentColor;
}

.ws3gqmbbo {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M30.5 31.5h10V37h-10zM29 25.25l-9 5.196V20.054z");
}
</style><path class="ws3gqmbbo"/><path class="g03i93bne"/><path class="mukya3bnb"/><circle class="vv5hzybsw"/><circle class="c55d2bcml"/><path class="hdq5d2jgy"/><path class="tz7ozscly"/>`,
		"fallback": "arcticons:net-mo-tv-tokyo",
	});
}

export default Component;

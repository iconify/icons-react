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
		"content": `<style>.j3s9ivbxi {
  width: 37px;
  height: 37px;
  x: 5.5px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}

.kbhyv7byj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m16.45 33.52l-3.82-7.965c-.457 2.167-2.34 3.549-3.66 4.254l-3.402 1.814l.018 5.848l5.818-3.104c1.209-.645 3.15-1.365 5.047-.848zM28.02 8.629c-2.468.088-5.038.759-7.521 2.084c-2.899 1.547-5.716 4.646-7.188 10.98l6.344 13.22c6.577 2.719 10.99 2.122 14.03.5c7.948-4.241 10.8-12.94 7.195-19.71c-2.482-4.651-7.425-7.274-12.86-7.08z");
}

.lkqsmibqa {
  cx: 27.54px;
  cy: 27.21px;
  r: 3.031px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.xbl1hyb9c {
  cx: 27.54px;
  cy: 17.38px;
  r: 3.031px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><circle class="xbl1hyb9c"/><circle class="lkqsmibqa"/><rect class="j3s9ivbxi"/><path class="kbhyv7byj"/>`,
		"fallback": "arcticons:score-table-tennis",
	});
}

export default Component;

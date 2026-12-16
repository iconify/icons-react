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
		"content": `<style>.a_cuw6f-w {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.464 18.964A5 5 0 1 1 24 27.5m3.536 13.535A5 5 0 1 1 24 32.5m11.036-6.036A5 5 0 1 1 26.5 30m1.036-11.036l7.5 7.5m0 7.072l-7.5 7.5M21.5 30a5 5 0 1 0-8.535 3.536m7.499-14.572l-7.5 7.5m0 7.072l7.5 7.5");
}

.bk93tq6pp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M11.5 5.5c.806 6.994 4.605 9.226 10.5 11c-.798-3.167-3.165-5.39-6.5-7.5");
}

.g91mn73-w {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M26.5 30c.008-1.185.142-2.42 1.036-3.964M21.5 30c-.008 1.185-.141 2.42-1.035 3.965M24 32.5c1.185.008 2.42.142 3.965 1.036M24 27.5c-1.185-.008-2.42-.141-3.964-1.035M23.5 16c.231-4.803 3.118-6.952 8-7m0 0c-.231 4.803-3.118 6.953-8 7m0 0c-.805-6.994-5.709-9.836-12-10.5");
}
</style><path class="a_cuw6f-w"/><path class="g91mn73-w"/><path class="bk93tq6pp"/>`,
		"fallback": "arcticons:pi-hole",
	});
}

export default Component;

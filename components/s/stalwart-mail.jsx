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
		"content": `<style>.k5opgac-k {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.5 26L24 36L5.5 26m37 7.921L33.1 39m-18.2 0l-9.4-5.079");
}

.wioald5or {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.5 19L24 29L5.5 19L24 9z");
}

.zhehulbas {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 9v10h18.5");
}
</style><path class="zhehulbas"/><path class="wioald5or"/><path class="k5opgac-k"/>`,
		"fallback": "arcticons:stalwart-mail",
	});
}

export default Component;

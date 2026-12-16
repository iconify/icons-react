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
		"content": `<style>.hkeaa4oxn {
  cx: 10px;
  cy: 38px;
  r: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.kdk_x5bga {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.028 28.012a15.5 15.5 0 1 1 10.96 10.96l-1.553 5.796A21.5 21.5 0 1 0 3.233 29.565z");
}

.ui1zimbxa {
  cx: 24px;
  cy: 24px;
  r: 10.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><path class="kdk_x5bga"/><circle class="ui1zimbxa"/><circle class="hkeaa4oxn"/>`,
		"fallback": "arcticons:smartrss",
	});
}

export default Component;

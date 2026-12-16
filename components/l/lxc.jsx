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
		"content": `<style>.yhptc9j3z {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 17.5L24 6.5m18.5 11L24 6.5m-18.5 11v13m37 0L24 41.5m-18.5-11l18.5 11M42.5 24L24 35M5.5 24L24 35M5.5 20.75l18.5 11m18.5-1.25v-13m-37 0l9.25 5.5L24 17.5L14.75 12M24 17.5l9.25 5.5l9.25-5.5M14.75 23v3.25M24 17.5v3.25M33.25 23v6.5M24 31.75l9.25-5.5l-9.25-5.5l-9.25 5.5m9.25 5.5v9.75");
}
</style><path class="yhptc9j3z"/>`,
		"fallback": "arcticons:lxc",
	});
}

export default Component;

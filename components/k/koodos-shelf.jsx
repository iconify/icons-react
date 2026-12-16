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
		"content": `<style>.tu_dpuxbq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 42.364h31.084a4.475 4.475 0 0 0 4.475-4.475V19.255a4.475 4.475 0 0 0-4.475-4.476H23.292a4.61 4.61 0 0 0 0 9.22h1.416a4.61 4.61 0 0 1 0 9.22H11.416a4.475 4.475 0 0 1-4.475-4.474V10.111a4.475 4.475 0 0 1 4.475-4.475H42.5");
}
</style><path class="tu_dpuxbq"/>`,
		"fallback": "arcticons:koodos-shelf",
	});
}

export default Component;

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
		"content": `<style>.n2q8ljmjt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m22.318 40.685l-9.084-5V18.64l9.084-6zm3.028-34.152l9.084 5v17.046l-9.084 6z");
}
</style><path class="n2q8ljmjt"/>`,
		"fallback": "arcticons:puffco",
	});
}

export default Component;

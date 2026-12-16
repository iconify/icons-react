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
		"content": `<style>.f0e0gvbwx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M8.5 18.5v15h7v-15zm0 17v7h22v-7zm24-8v15h7v-15zm0-9v6h7v-6zm-15 0v15h13v-15zm21.983-2s3.256-2.03 2.997-3c-.26-.97-18.48-8-18.48-8h-1.94s-16.282 7.039-16.54 8s2.997 3 2.997 3z");
}
</style><path class="f0e0gvbwx"/>`,
		"fallback": "arcticons:socialhome",
	});
}

export default Component;

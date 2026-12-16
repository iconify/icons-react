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
		"content": `<style>.kvp1h43na {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M25.192 45.5c11.854-.659 20.93-10.811 20.272-22.676S34.662 1.874 22.808 2.534C10.954 3.193 1.878 13.345 2.536 25.21c.608 10.944 9.338 19.682 20.272 20.29V27.57a3.586 3.586 0 1 1 2.384 0z");
}
</style><path class="kvp1h43na"/>`,
		"fallback": "arcticons:yono-sbi",
	});
}

export default Component;

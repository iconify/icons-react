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

.tu5i0ft_p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m5.5 9.97l10.46 27.02L26.61 9.52l1.89 27.47m14 0a7.16 7.16 0 0 1-7.16-7.16v-4.65c0-3.95 3.21-7.16 7.16-7.16");
}
</style><rect class="j3s9ivbxi"/><path class="tu5i0ft_p"/>`,
		"fallback": "arcticons:my-mobiliar",
	});
}

export default Component;

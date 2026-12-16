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
		"content": `<style>.jc1oydeao {
  width: 39px;
  height: 31px;
  x: 4.5px;
  y: 8.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}

.jw8_gxb9d {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28 26.499c1.554 5.8 7.896-.25 4-2.5m-4-2.5c1.554-5.8 7.896.25 4 2.5m-12 2.5c-1.555 5.8-7.897-.25-4-2.5m4-2.5c-1.555-5.8-7.897.25-4 2.5m4-2.5h8m0 5h-8M4.5 34l11.251-5.77m16.339-8.379L43.5 14");
}
</style><rect class="jc1oydeao"/><path class="jw8_gxb9d"/>`,
		"fallback": "arcticons:conduwuit-alt",
	});
}

export default Component;

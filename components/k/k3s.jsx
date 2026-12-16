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

.u1a3hlb-l {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 12za2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-5 0v-7A2.5 2.5 0 0 1 24 12m2.332 16.251za2.5 2.5 0 0 1 3.415-.915l6.063 3.5a2.5 2.5 0 0 1-2.5 4.33l-6.063-3.5a2.5 2.5 0 0 1-.915-3.415m-4.665-.001za2.5 2.5 0 0 0-3.415-.915l-6.062 3.5a2.5 2.5 0 1 0 2.5 4.33l6.062-3.5a2.5 2.5 0 0 0 .915-3.415");
}
</style><rect class="jc1oydeao"/><path class="u1a3hlb-l"/>`,
		"fallback": "arcticons:k3s",
	});
}

export default Component;

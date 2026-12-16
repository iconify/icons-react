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
		"content": `<style>.edxnm1b3r {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.421 19.963c-.634-.826-1.43-1.133-2.535-1.133h-1.523a2.59 2.59 0 0 0-2.588 2.588A2.58 2.58 0 0 0 24.358 24h1.688a2.57 2.57 0 0 1 1.824.756l-.007-.007l2.991 3.288c.871.769 1.43 1.133 2.536 1.133h1.53a2.58 2.58 0 0 0 2.58-2.58v-.01A2.58 2.58 0 0 0 34.92 24h-1.688a2.58 2.58 0 0 1-2.582-2.582a2.59 2.59 0 0 1 2.587-2.588h1.523c1.106 0 1.901.307 2.535 1.133m-18.575-.138a5.17 5.17 0 1 0-3.05 9.346c2.483 0 2.747-1.894 5.038-1.894s2.308 1.893 4.424 1.893c.903 0 1.47-.344 2.001-.738");
}

.j3s9ivbxi {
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
</style><path class="edxnm1b3r"/><rect class="j3s9ivbxi"/>`,
		"fallback": "arcticons:mycss",
	});
}

export default Component;

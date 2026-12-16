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
		"content": `<style>.jucu8l5bu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M36.126 42.5H9.272A3.77 3.77 0 0 1 5.5 38.728V11.874m13.012.792h17.35m-17.35 8.147h17.35m-17.35 8.147h9.656");
}

.x7gvkzblr {
  width: 30.626px;
  height: 30.626px;
  x: 11.874px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 3.772px;
  ry: 3.772px;
}
</style><rect class="x7gvkzblr"/><path class="jucu8l5bu"/>`,
		"fallback": "arcticons:calibre-web-companion",
	});
}

export default Component;

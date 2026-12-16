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
		"content": `<style>.dxi81hfuh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M12.5 13.75c0-5.109 5.149-9.25 11.5-9.25s11.5 4.141 11.5 9.25v20.5c0 5.109-5.149 9.25-11.5 9.25s-11.5-4.141-11.5-9.25z");
}

.pzq7cfbxs {
  cx: 24px;
  cy: 11.25px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 10px;
  ry: 6.75px;
}
</style><ellipse class="pzq7cfbxs"/><path class="dxi81hfuh"/>`,
		"fallback": "arcticons:moto-sound-flow",
	});
}

export default Component;

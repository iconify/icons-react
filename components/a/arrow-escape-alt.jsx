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
		"content": `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.xwww6nnes {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.486 21.103H2.696m15.724 4.709l4.71-4.71l-4.71-4.709m-.934 19.769H6.272m12.148 4.709l4.71-4.71l-4.71-4.709m16.047-17.684V42.78m4.711-29.947l-4.71-4.709l-4.709 4.71");
}
</style><circle class="cpk0fnbgt"/><path class="xwww6nnes"/>`,
		"fallback": "arcticons:arrow-escape-alt",
	});
}

export default Component;

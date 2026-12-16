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

.edi79mb8h {
  cx: 24px;
  cy: 24px;
  r: 4.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.hv_nw9bvy {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m36.933 41.175l-4.447-4.447c-.708-.708-2.192-1.768-3.536-2.122c-3.535-.99-6.364-.99-9.9 0c-1.272.424-2.828 1.414-3.535 2.121l-4.447 4.448M6.825 11.067l4.447 4.448c.707.707 1.768 2.191 2.121 3.535c.99 3.536.99 6.364 0 9.9c-.424 1.272-1.414 2.828-2.12 3.535l-4.448 4.448m4.242-30.108l4.448 4.447c.707.707 2.191 1.768 3.535 2.121c3.536.99 6.364.99 9.9 0c1.272-.424 2.828-1.414 3.535-2.121l4.448-4.448m4.242 30.108l-4.447-4.447c-.708-.708-1.768-2.192-2.122-3.536c-.99-3.535-.99-6.364 0-9.9c.424-1.272 1.414-2.828 2.121-3.535l4.448-4.447M8.797 39.203l9.193-9.192M30.01 17.99l9.192-9.192m.001 30.405l-9.192-9.192M17.99 17.99L8.798 8.798");
}
</style><circle class="cpk0fnbgt"/><path class="hv_nw9bvy"/><circle class="edi79mb8h"/>`,
		"fallback": "arcticons:sonarr",
	});
}

export default Component;

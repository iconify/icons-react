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
		"content": `<style>.mavxrdjjn {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.5 29.312c-5.713 3.075-20.422 4.885-37.001 5.94m37.001-2.45c-5.78 2.792-20.458 3.88-37.001 4.12M21.95 21.107l-.018.057c-.778 2.546-3.473 4.61-6.019 4.61s-3.98-2.064-3.201-4.61l1.435-4.697c.778-2.546 3.473-4.61 6.019-4.61s3.98 2.064 3.201 4.61l-.017.057m3.065 2.292h4.537m.295 6.959h-6.958l4.252-13.918H35.5");
}

.p1um_wbqu {
  width: 37px;
  height: 37px;
  x: 5.501px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}
</style><rect class="p1um_wbqu"/><path class="mavxrdjjn"/>`,
		"fallback": "arcticons:consumers-energy",
	});
}

export default Component;

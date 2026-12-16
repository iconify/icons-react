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
		"content": `<style>.hu_76lblt {
  cx: 27.827px;
  cy: 17.676px;
  r: 0.75px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.hven75b3y {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M27.827 20.453v7.628m-10.949-1.45a2.879 2.879 0 0 1-5.378-1.429v-1.87a2.878 2.878 0 0 1 5.376-1.434M36.5 28.081v-4.75a2.879 2.879 0 0 0-5.757 0m-.001 4.75v-7.628m-11.406 2.878a2.879 2.879 0 1 1 5.758 0v1.872a2.879 2.879 0 1 1-5.758 0z");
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

.jeuodacyw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M34.511 34.718c-.336-.438-.757-.6-1.344-.6h-.807a1.369 1.369 0 1 0-.003 2.74h.896c.377 0 .719.153.966.4l-.004-.004l1.586 1.743c.462.408.757.6 1.344.6h.811c.755 0 1.367-.611 1.367-1.366v-.006c0-.755-.612-1.367-1.367-1.367h-.895a1.37 1.37 0 0 1-1.369-1.37c0-.757.615-1.37 1.372-1.37h.807c.586 0 1.008.162 1.344.6m-9.845-.074a2.74 2.74 0 1 0-1.616 4.953c1.315 0 1.455-1.002 2.669-1.002s1.223 1.003 2.345 1.003c.478 0 .779-.182 1.06-.392");
}
</style><rect class="j3s9ivbxi"/><path class="jeuodacyw"/><circle class="hu_76lblt"/><path class="hven75b3y"/>`,
		"fallback": "arcticons:css-coin",
	});
}

export default Component;

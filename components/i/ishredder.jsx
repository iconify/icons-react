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

.sglqj-ijl {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m24 20.613l-4.852 2.79l1.395-4.892l-4.165-3.478l5.54-.708L24 8.765l2.083 5.56l5.54.708l-4.166 3.478l1.395 4.893z");
}

.zxzdmnbuq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M26.083 14.325L24 17.115l-2.082-2.79m-1.375 4.185L24 17.117l3.457 1.395M24 20.613v-3.498m-1.904 16.188v-7.616h2.493c1.41 0 2.553 1.145 2.553 2.558s-1.143 2.558-2.553 2.558h-2.493m2.493 0l2.493 2.498m-12.124-7.614v7.616m5.045-7.616v7.616m-5.045-3.822h5.045M7.97 32.469c.467.608 1.053.834 1.868.834h1.127a1.9 1.9 0 0 0 1.9-1.9v-.008a1.9 1.9 0 0 0-1.9-1.9H9.721a1.9 1.9 0 0 1-1.902-1.902c0-1.052.854-1.906 1.906-1.906h1.122c.815 0 1.4.227 1.867.835m16.52 2.973h2.483m1.325 3.808h-3.808v-7.616h3.808m2.093 7.616v-7.616h1.714a3.33 3.33 0 0 1 3.332 3.332v.952a3.33 3.33 0 0 1-3.332 3.332z");
}
</style><circle class="cpk0fnbgt"/><path class="sglqj-ijl"/><path class="zxzdmnbuq"/>`,
		"fallback": "arcticons:ishredder",
	});
}

export default Component;

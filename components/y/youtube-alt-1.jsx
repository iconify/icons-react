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
		"content": `<style>.gbzn5bcrw {
  cx: 35.626px;
  cy: 36.785px;
  r: 2.131px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.jqc5p9bhd {
  width: 37px;
  height: 37px;
  x: 5.5px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 10.631px;
  ry: 10.631px;
}

.n42gx4inr {
  width: 29.533px;
  height: 25.178px;
  x: 9.234px;
  y: 8.916px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 7.835px;
  ry: 7.835px;
}

.nt6ois8sx {
  cx: 12.411px;
  cy: 36.785px;
  r: 2.131px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pukjvabep {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M25.645 39.042v-2.047m1.607 1.524v-1m1.608.75v-.5");
}

.v6ces5bmm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 39.252v-2.467m-1.608 2.257v-2.047m-1.607 1.524v-1m-1.607.75v-.5");
}
</style><rect class="jqc5p9bhd"/><rect class="jqc5p9bhd"/><rect class="n42gx4inr"/><circle class="nt6ois8sx"/><path class="v6ces5bmm"/><circle class="gbzn5bcrw"/><path class="pukjvabep"/>`,
		"fallback": "arcticons:youtube-alt-1",
	});
}

export default Component;

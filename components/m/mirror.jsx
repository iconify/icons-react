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
		"content": `<style>.jh2cgcv_p {
  width: 33.123px;
  height: 23.63px;
  x: 7.468px;
  y: 9.123px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2.22px;
  ry: 2.22px;
}

.ktb2af0xf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M4.5 38.877h39");
}

.stzfxbbjz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M25.842 20.3h-4.288a2.96 2.96 0 0 0-2.96 2.96v3.266");
}

.wu09w8bui {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m31.558 20.3l-5.717 5.257V15.043z");
}
</style><path class="ktb2af0xf"/><rect class="jh2cgcv_p"/><path class="wu09w8bui"/><path class="stzfxbbjz"/>`,
		"fallback": "arcticons:mirror",
	});
}

export default Component;

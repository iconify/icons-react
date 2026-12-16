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
		"content": `<style>.b2sspbcfd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.71 42.031A21.5 21.5 0 0 1 5.97 12.292m5.39-5.685C19.916.391 31.722 1.32 39.2 8.798s8.407 19.284 2.19 27.84");
}

.ey5glgbuf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M31 24.651a7 7 0 1 1-14 0a7 7 0 0 1 14 0");
}

.lmpuo4bbs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.1 11.841A14.5 14.5 0 0 1 36.158 31.9m-5.578 5.021a14.5 14.5 0 0 1-16.84-2.667a14.5 14.5 0 0 1-2.667-16.84M36.16 31.901l5.233 4.74M11.36 6.607l4.74 5.233m-10.132.451l5.112 5.127m19.5 19.503l5.127 5.112");
}
</style><path class="b2sspbcfd"/><path class="lmpuo4bbs"/><path class="ey5glgbuf"/>`,
		"fallback": "arcticons:void-linux-alt",
	});
}

export default Component;

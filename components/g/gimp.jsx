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
		"content": `<style>.a_5e27b4e {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.916 11.409c-.967 1.682-2.187 3.238-1.094 4.479");
}

.bamtt-8mf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.586 24.963c1.14.231 1.54 1.187 1.725 1.857m9.675 8.496c1.206-1.272 2.696-.416 3.282 1.14s.446 4.714 1.232 5.423c-1.448-.155-6.486-4.484-4.514-6.563m-11.247-8.551l11.348 8.45");
}

.dtp1xb-ve {
  cx: 15.953px;
  cy: 19.201px;
  r: 1.417px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.hfc1tlz6u {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.916 27.567c3.282.57 5.648-.382 7.004-1.676");
}

.n_e928b6e {
  cx: 23.941px;
  cy: 17.938px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 5.03px;
  ry: 4.822px;
}

.og9j53bau {
  cx: 15.46px;
  cy: 18.67px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 3.451px;
  ry: 3.104px;
}

.qf2w_1b0h {
  cx: 6.408px;
  cy: 19.516px;
  r: 0.995px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.sd52pamwx {
  cx: 8.141px;
  cy: 21.914px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4.02px;
  ry: 5.446px;
}

.uic00zblr {
  cx: 25.135px;
  cy: 18.847px;
  r: 2.218px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.z1338civj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M27.3 14.35s8.28-1.82 10.283-8.228c2.064 9.767 1.232 25.943-12.294 25.943c-10.076 0-14.782-5.366-14.782-5.366m1.366-6.446c.475-3.286.136-10.896.136-10.896c2.31 5.238 7.78 5.858 7.78 5.858");
}
</style><ellipse class="n_e928b6e"/><ellipse class="og9j53bau"/><ellipse transform="rotate(-39.169 8.141 21.914)" class="sd52pamwx"/><path class="z1338civj"/><path class="hfc1tlz6u"/><path class="bamtt-8mf"/><circle class="uic00zblr"/><circle class="dtp1xb-ve"/><circle class="qf2w_1b0h"/><path class="a_5e27b4e"/>`,
		"fallback": "arcticons:gimp",
	});
}

export default Component;

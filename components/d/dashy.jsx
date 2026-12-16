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
		"content": `<style>.b4aaoxbky {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.551 20.137c-.922-1.18-2.663-1.02-5.683-.733c2.216-2.67 5.371-5.315 8.739-3.282m12.474-5.202c.208 9.426-7.879 15.455-10.253 15.91l-1.06-.354L24 27.536l-.708-.707c-1.813 2.067-3.018 3.531-3.932 5.968c1.368.68 1.912 2.12 2.018 3.432c1.203.325 2.117 2.354 1.561 3.682");
}

.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.d0ik_m0kw {
  cx: 17.282px;
  cy: 24px;
  r: 0.75px;
  fill: currentColor;
}

.dm8bcczoq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M27.863 26.45c1.181.922 1.02 2.662.733 5.682c2.67-2.215 5.315-5.37 3.282-8.739m-18.131-.376h-2.121m1.06 1.061v-2.121m13.49 8.659h-2.121m1.061 1.06v-2.121");
}

.exicbacpb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m21.171 24.708l2.121 2.122m-1.767-4.597l4.243 4.243");
}

.kch4-d8fy {
  cx: 14.808px;
  cy: 17.636px;
  r: 0.75px;
  fill: currentColor;
}

.m67_svb8l {
  cx: 24.159px;
  cy: 35.003px;
  r: 0.75px;
  fill: currentColor;
}

.pg8qeacow {
  cx: 28.95px;
  cy: 19.05px;
  r: 2px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.rer9mmr2v {
  cx: 28.598px;
  cy: 35.003px;
  r: 0.75px;
  fill: currentColor;
}

.v4x9inbvo {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.505 18.832a14.5 14.5 0 0 1-4.397 18.314a14.5 14.5 0 1 1-1.939-24.65m1.631-.226a15.5 15.5 0 0 1 4.93 4.93");
}

.w10sqnbvi {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M37.081 10.92c-9.427-.208-15.456 7.878-15.91 10.252l.354 1.06l-1.061 1.769l.707.707c-2.067 1.813-3.53 3.018-5.968 3.932c-.68-1.368-2.12-1.912-3.432-2.018c-.325-1.202-2.354-2.117-3.682-1.56");
}
</style><circle class="cpk0fnbgt"/><path class="v4x9inbvo"/><path class="w10sqnbvi"/><circle class="pg8qeacow"/><path class="b4aaoxbky"/><path class="dm8bcczoq"/><circle class="d0ik_m0kw"/><circle class="rer9mmr2v"/><circle class="m67_svb8l"/><circle class="kch4-d8fy"/><path class="exicbacpb"/>`,
		"fallback": "arcticons:dashy",
	});
}

export default Component;

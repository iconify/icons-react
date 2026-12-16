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
		"content": `<style>.i649albmp {
  cx: 8.25px;
  cy: 24px;
  r: 4px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.jil0e-b5c {
  cx: 18.75px;
  cy: 22.5px;
  r: 0.75px;
  fill: currentColor;
}

.lhdffmicv {
  cx: 18.75px;
  cy: 26px;
  r: 0.75px;
  fill: currentColor;
}

.ltlpcsb_q {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M41.75 18.5h2v11h-2m-18 0h-2v-11h2");
}

.r0poxm9jq {
  cx: 37.75px;
  cy: 24px;
  r: 4px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.uzc2klblq {
  cx: 15.25px;
  cy: 26px;
  r: 0.75px;
  fill: currentColor;
}

.v5qelgj0v {
  cx: 27.75px;
  cy: 24px;
  r: 4px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.yz6bblbti {
  cx: 15.25px;
  cy: 22.5px;
  r: 0.75px;
  fill: currentColor;
}
</style><circle class="i649albmp"/><circle class="v5qelgj0v"/><circle class="r0poxm9jq"/><circle class="yz6bblbti"/><circle class="uzc2klblq"/><circle class="jil0e-b5c"/><circle class="lhdffmicv"/><path class="ltlpcsb_q"/>`,
		"fallback": "arcticons:headscale",
	});
}

export default Component;

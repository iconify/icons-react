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
		"content": `<style>.cggr4fyja {
  cx: 28.5px;
  cy: 30.001px;
  r: 2px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.fvt-zkwnv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m21.834 43.229l-2.618 1.732l-1.607-2.696l-2.938 1.106l-.966-2.987l-3.11.426l-.277-3.127l-3.127-.278l.425-3.11l-2.987-.966l1.107-2.938l-2.697-1.606l1.733-2.618L2.5 24l2.272-2.166l-1.733-2.618l2.697-1.606l-1.107-2.938l2.987-.966l-.425-3.11l3.127-.278l.277-3.127l3.11.425l.967-2.986l2.937 1.106l1.607-2.696l2.618 1.732L24 2.5l2.167 2.272l2.617-1.732l1.607 2.696l2.938-1.106l.966 2.986l3.11-.425l.277 3.127l3.127.277l-.425 3.11l2.987.967l-1.107 2.938l2.697 1.606l-1.733 2.618L45.5 24l-2.272 2.167l1.733 2.618l-2.697 1.606l1.107 2.938l-2.987.966l.425 3.11l-3.126.278l-.278 3.127l-3.11-.425l-.966 2.986l-2.938-1.107l-1.607 2.697l-2.617-1.732");
}

.ilmxjhtrk {
  cx: 29.25px;
  cy: 30.001px;
  r: 0.75px;
  fill: currentColor;
}

.ogyjpnbww {
  cx: 20.25px;
  cy: 30.001px;
  r: 0.75px;
  fill: currentColor;
}

.qzzf_jgoi {
  cx: 19.5px;
  cy: 30.001px;
  r: 2px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.sos167edo {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.834 43.042C15.001 36 10.001 33 9.501 27S18 15.5 24 24m2.168 19.042C33 36 38 33 38.5 27S30 15.5 24 24m-2.166 19.042c1-.5 3.333-.5 4.333 0m-4.333.187c0 3.028 4.333 3.028 4.333 0M24 24v18.667");
}
</style><path class="fvt-zkwnv"/><path class="sos167edo"/><circle class="cggr4fyja"/><circle class="qzzf_jgoi"/><circle class="ogyjpnbww"/><circle class="ilmxjhtrk"/>`,
		"fallback": "arcticons:hedgedoc",
	});
}

export default Component;

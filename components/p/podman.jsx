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
		"content": `<style>.cwbj_ow8v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M12.743 32v-8c0-7.75 5.75-12.5 10.25-12.5h2c4.5 0 10.25 4.75 10.25 12.5v8");
}

.h9b5-tr4c {
  cx: 19.243px;
  cy: 19.855px;
  r: 1.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.hb9clxb8u {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m24 44.493l-8.211-4.078l-8.229-4.04l-2.01-9.125l-2.05-9.115l5.704-7.301l5.673-7.327l9.123.02l9.123-.02l5.673 7.327l5.704 7.3l-2.05 9.116l-2.01 9.125l-8.229 4.04z");
}

.in0e23jqm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.993 24.855v-1m2.25 1.5v-1m-4.5 1v-1m6.25-1l4.5.5m-4.5 1l5 1m-13-2.5l-4.5.5m4.5 1l-5 1M10.743 32h26.5");
}

.trizkkbxc {
  cx: 28.743px;
  cy: 19.855px;
  r: 1.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ymvxz89my {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.243 16.854c1.5-1 2.5-1 4 0m5.5 0c1.5-1 2.5-1 4 0m-7.5 5.098c.506-.28 1-.292 1.5 0s.5.903.5.903s-.75 1-1.25 1s-1.25-1-1.25-1s-.006-.622.5-.903m.75 2.903c1 1.5 1.5 2 2.25.5m-2.25-.5c-1 1.5-1.5 2-2.25.5");
}
</style><path class="hb9clxb8u"/><path class="cwbj_ow8v"/><path class="ymvxz89my"/><circle class="h9b5-tr4c"/><circle class="trizkkbxc"/><path class="in0e23jqm"/>`,
		"fallback": "arcticons:podman",
	});
}

export default Component;

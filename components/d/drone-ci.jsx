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
		"content": `<style>.c0x2z7bhp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.286 11.371a10.5 10.5 0 0 1 12.67 1.67a10.5 10.5 0 0 1 1.67 12.67m-3.84 3.85a10.5 10.5 0 0 1-12.67-1.669a10.5 10.5 0 0 1-1.669-12.67m18.179 10.489l7.018 7.018m-10.858-3.168l7.945 7.945M18.436 15.211l-7.945-7.945m11.795 4.105l-7.018-7.018");
}

.if48imbks {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M33.036 20.461a5.5 5.5 0 1 1-11 0a5.5 5.5 0 0 1 11 0");
}

.w47c6cbph {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M40.706 37.531a21.5 21.5 0 0 1-21.54 7.418a21.5 21.5 0 0 1-16.11-16.11A21.5 21.5 0 0 1 10.474 7.3m4.772-2.94a21.5 21.5 0 0 1 28.388 28.388");
}
</style><path class="w47c6cbph"/><path class="c0x2z7bhp"/><path class="if48imbks"/>`,
		"fallback": "arcticons:drone-ci",
	});
}

export default Component;

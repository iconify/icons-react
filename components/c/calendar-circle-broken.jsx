import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fexp0celr.css';
import '../../css/t/t3q15dodw.css';
import '../../css/l/l5iyg5bpp.css';
import '../../css/m/m8z3z_gvu.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fexp0celr"/><path class="t3q15dodw"/><path class="l5iyg5bpp"/><path class="m8z3z_gvu"/><path class="uhylgybmb"/></g>`,
		"fallback": "fmicon:calendar-circle-broken",
	});
}

export default Component;

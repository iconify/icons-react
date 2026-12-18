import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rffu64n4d.css';
import '../../css/c/cru9jq7oa.css';
import '../../css/k/kvkdt5bly.css';
import '../../css/l/lk4g138ws.css';
import '../../css/i/iwve-9bzc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rffu64n4d"/><circle class="cru9jq7oa"/><circle class="kvkdt5bly"/><path class="lk4g138ws"/><path class="iwve-9bzc"/></g>`,
		"fallback": "nodo:frog",
	});
}

export default Component;

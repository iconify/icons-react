import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/oj7wq7-cz.css';
import '../../css/u/uqnfw6lbo.css';
import '../../css/u/uuvtolbrw.css';
import '../../css/t/tof_cobvs.css';
import '../../css/q/qe5_-yb8t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="oj7wq7-cz"/><path class="uqnfw6lbo"/><path class="uuvtolbrw"/><path class="tof_cobvs"/><path class="qe5_-yb8t"/></g>`,
		"fallback": "fmicon:microscope-outline",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yl648yb_g.css';
import '../../css/b/b11z6f3yd.css';
import '../../css/m/mcm2vrbsa.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="yl648yb_g"/><path class="b11z6f3yd"/><path class="mcm2vrbsa"/></g>`,
		"fallback": "kubai-duotone:monitor-check",
	});
}

export default Component;

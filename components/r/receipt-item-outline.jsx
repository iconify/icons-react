import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ik1skjm5h.css';
import '../../css/n/nlncn2brd.css';
import '../../css/f/fyuc60siu.css';
import '../../css/u/ub17vrbsg.css';
import '../../css/q/q6m0wnhgt.css';
import '../../css/o/oduwugbpp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ik1skjm5h"/><path class="nlncn2brd"/><path class="fyuc60siu"/><path class="ub17vrbsg"/><path class="q6m0wnhgt"/><path class="oduwugbpp"/></g>`,
		"fallback": "fmicon:receipt-item-outline",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tth3z9bhk.css';
import '../../css/q/qp63-lb_q.css';
import '../../css/h/h6ur1-9xy.css';
import '../../css/s/sd36wnkca.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tth3z9bhk"/><path class="qp63-lb_q"/><path class="h6ur1-9xy"/><path class="sd36wnkca"/></g>`,
		"fallback": "fmicon:percentage-square-bulk",
	});
}

export default Component;

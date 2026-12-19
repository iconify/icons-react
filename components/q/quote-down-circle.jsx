import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/awga7ub-y.css';
import '../../css/i/i8qv5acvc.css';
import '../../css/q/q1pcx-l-q.css';
import '../../css/y/yg8iqfbjv.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="awga7ub-y"/><path class="i8qv5acvc"/><path class="q1pcx-l-q"/><path class="yg8iqfbjv"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:quote-down-circle",
	});
}

export default Component;

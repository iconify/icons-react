import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nkbpq1_li.css';
import '../../css/v/vd8knob0s.css';
import '../../css/d/dsm1y1bxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nkbpq1_li"/><path class="vd8knob0s"/><path class="dsm1y1bxp"/></g>`,
		"fallback": "fmicon:pen-remove-bold",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r_bbbv54h.css';
import '../../css/e/epolo9gyz.css';
import '../../css/u/uwaav3b3s.css';
import '../../css/o/oboa75qln.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r_bbbv54h"/><path class="epolo9gyz"/><path class="uwaav3b3s"/><path class="oboa75qln"/></g>`,
		"fallback": "fmicon:monitor-outline",
	});
}

export default Component;

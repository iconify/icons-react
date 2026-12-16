import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/s/sy--6_b9i.css';
import '../../css/r/rk373r0ts.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="sy--6_b9i wm-k"/><path class="rk373r0ts wm-k"/></g>`,
		"fallback": "withicons:lion-head-solid",
	});
}

export default Component;

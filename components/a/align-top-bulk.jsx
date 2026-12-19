import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lst94q9qb.css';
import '../../css/k/krrl-e5aq.css';
import '../../css/m/ml7ptzxzz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lst94q9qb"/><path class="krrl-e5aq"/><path class="ml7ptzxzz"/></g>`,
		"fallback": "fmicon:align-top-bulk",
	});
}

export default Component;

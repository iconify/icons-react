import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/utma7hbgp.css';
import '../../css/w/wm48q947l.css';
import '../../css/o/o52_xk69i.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="utma7hbgp"/><path class="wm48q947l"/><path class="o52_xk69i"/></g>`,
		"fallback": "kubai-duotone:id-card",
	});
}

export default Component;

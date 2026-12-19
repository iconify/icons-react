import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/ju6nm9bdi.css';
import '../../css/p/p2yl56b4o.css';
import '../../css/q/qp2t27b0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ju6nm9bdi"/><path class="p2yl56b4o"/><path class="qp2t27b0q"/></g>`,
		"fallback": "fmicon:user-octagon-outline",
	});
}

export default Component;

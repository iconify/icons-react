import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qc_mnlbyd.css';
import '../../css/q/qlvsb-o9o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qc_mnlbyd"/><path class="qlvsb-o9o"/></g>`,
		"fallback": "fmicon:illustrator-bold",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/ddvgu8bvv.css';
import '../../css/n/n5o_87b8z.css';
import '../../css/v/va1br4_gb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ddvgu8bvv"><path class="n5o_87b8z"/><path class="va1br4_gb"/></g>`,
		"fallback": "hugeicons:dashboard-circle-edit",
	});
}

export default Component;

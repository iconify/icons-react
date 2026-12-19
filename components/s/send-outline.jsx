import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vxdx4rbip.css';
import '../../css/b/bvpuw5b_y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vxdx4rbip"/><path class="bvpuw5b_y"/></g>`,
		"fallback": "fmicon:send-outline",
	});
}

export default Component;

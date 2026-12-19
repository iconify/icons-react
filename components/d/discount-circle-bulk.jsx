import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/w/wqg4pfb1g.css';
import '../../css/a/ax34zlq4r.css';
import '../../css/b/biwl0zb5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="wqg4pfb1g"/><path class="ax34zlq4r"/><path class="biwl0zb5q"/></g>`,
		"fallback": "fmicon:discount-circle-bulk",
	});
}

export default Component;

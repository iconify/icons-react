import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/htlt03btm.css';
import '../../css/g/gwonplbpb.css';
import '../../css/c/cq7evxbqd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="htlt03btm"/><path class="gwonplbpb"/><path class="cq7evxbqd"/></g>`,
		"fallback": "fmicon:volume-low-2-bulk",
	});
}

export default Component;

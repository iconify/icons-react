import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yfq1upb_q.css';
import '../../css/z/zo7we2bic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yfq1upb_q"/><path class="zo7we2bic"/></g>`,
		"fallback": "fmicon:path-bold",
	});
}

export default Component;

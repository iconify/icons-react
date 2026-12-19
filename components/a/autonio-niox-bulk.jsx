import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/q/qy-uq63bv.css';
import '../../css/g/gvjoerisd.css';
import '../../css/z/zhi8xubso.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="qy-uq63bv"/><path class="gvjoerisd"/><path class="zhi8xubso"/></g>`,
		"fallback": "fmicon:autonio-niox-bulk",
	});
}

export default Component;

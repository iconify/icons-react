import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t2h7z2bej.css';
import '../../css/g/g3lbebcvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t2h7z2bej"/><path class="g3lbebcvs"/></g>`,
		"fallback": "fmicon:copy-success-bulk",
	});
}

export default Component;

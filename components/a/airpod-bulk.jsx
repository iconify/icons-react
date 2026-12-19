import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lqstufbsv.css';
import '../../css/f/fakp21b4h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lqstufbsv"/><path class="fakp21b4h"/></g>`,
		"fallback": "fmicon:airpod-bulk",
	});
}

export default Component;

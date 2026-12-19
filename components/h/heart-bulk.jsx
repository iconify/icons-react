import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hnlxabc_q.css';
import '../../css/k/kvbb_b7xq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hnlxabc_q"/><path class="kvbb_b7xq"/></g>`,
		"fallback": "fmicon:heart-bulk",
	});
}

export default Component;

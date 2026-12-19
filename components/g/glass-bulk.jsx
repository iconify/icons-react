import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g8645y3uf.css';
import '../../css/j/ja158cdeh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g8645y3uf"/><path class="ja158cdeh"/></g>`,
		"fallback": "fmicon:glass-bulk",
	});
}

export default Component;

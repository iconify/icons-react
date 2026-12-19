import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qsoo75r3i.css';
import '../../css/l/ljtrztbdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qsoo75r3i"/><path class="ljtrztbdy"/></g>`,
		"fallback": "fmicon:message-2-bulk",
	});
}

export default Component;

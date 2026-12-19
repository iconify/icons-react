import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x5o0zfnbo.css';
import '../../css/q/qqsrt-bnt.css';
import '../../css/g/g7ioaebom.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x5o0zfnbo"/><path class="qqsrt-bnt"/><path class="g7ioaebom"/></g>`,
		"fallback": "fmicon:sidebar-bottom-bulk",
	});
}

export default Component;

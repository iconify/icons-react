import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r6m5o3lql.css';
import '../../css/o/ony9j0qwr.css';
import '../../css/d/d1n9thrpc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r6m5o3lql"/><path class="ony9j0qwr"/><path class="d1n9thrpc"/></g>`,
		"fallback": "fmicon:ethereum-classic-etc-bulk",
	});
}

export default Component;

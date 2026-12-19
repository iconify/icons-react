import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u9c7lsb8x.css';
import '../../css/c/cdlud1bch.css';
import '../../css/c/cl7k6p2hq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u9c7lsb8x"/><path class="cdlud1bch"/><path class="cl7k6p2hq"/></g>`,
		"fallback": "fmicon:arrow-swap-horizontal-bulk",
	});
}

export default Component;

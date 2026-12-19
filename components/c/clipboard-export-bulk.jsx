import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i0v3-sbjh.css';
import '../../css/q/q01io_0oy.css';
import '../../css/u/uiyqq5bcy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i0v3-sbjh"/><path class="q01io_0oy"/><path class="uiyqq5bcy"/></g>`,
		"fallback": "fmicon:clipboard-export-bulk",
	});
}

export default Component;

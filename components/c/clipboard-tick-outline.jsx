import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wv54r-bsc.css';
import '../../css/z/z3xgsmbkk.css';
import '../../css/q/qlnie9bzd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wv54r-bsc"/><path class="z3xgsmbkk"/><path class="qlnie9bzd"/></g>`,
		"fallback": "fmicon:clipboard-tick-outline",
	});
}

export default Component;

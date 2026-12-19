import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/ffxtue90x.css';
import '../../css/d/dcilmubrm.css';
import '../../css/e/eqz2m1bdn.css';
import '../../css/q/q0oqe7b3b.css';
import '../../css/g/gfo-cabrf.css';
import '../../css/e/euc63wboc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ffxtue90x"/><path class="dcilmubrm"/><path class="eqz2m1bdn"/><path class="q0oqe7b3b"/><path class="gfo-cabrf"/><path class="euc63wboc"/></g>`,
		"fallback": "fmicon:coffee-bulk",
	});
}

export default Component;

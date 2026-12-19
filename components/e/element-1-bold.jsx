import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fh4lmqtdw.css';
import '../../css/q/qtqmdyb1i.css';
import '../../css/p/pgw4pue5u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fh4lmqtdw"/><path class="qtqmdyb1i"/><path class="pgw4pue5u"/></g>`,
		"fallback": "fmicon:element-1-bold",
	});
}

export default Component;

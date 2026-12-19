import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fh4lmqtdw.css';
import '../../css/i/ig_0k24rp.css';
import '../../css/h/h_ndlokjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fh4lmqtdw"/><path class="ig_0k24rp"/><path class="h_ndlokjl"/></g>`,
		"fallback": "fmicon:element-1-bulk",
	});
}

export default Component;

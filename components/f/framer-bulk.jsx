import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q_j846bwf.css';
import '../../css/b/bhrqxxcqz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q_j846bwf"/><path class="bhrqxxcqz"/></g>`,
		"fallback": "fmicon:framer-bulk",
	});
}

export default Component;

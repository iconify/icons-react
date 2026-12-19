import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s6g4y4i-k.css';
import '../../css/n/nh8q5pdak.css';
import '../../css/o/oj57piy3w.css';
import '../../css/t/t1qu2gzjq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s6g4y4i-k"/><path class="nh8q5pdak"/><path class="oj57piy3w"/><path class="t1qu2gzjq"/></g>`,
		"fallback": "fmicon:ship-outline",
	});
}

export default Component;

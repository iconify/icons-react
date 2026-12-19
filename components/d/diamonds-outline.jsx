import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jd7i1p2ew.css';
import '../../css/h/heisptvks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jd7i1p2ew"/><path class="heisptvks"/></g>`,
		"fallback": "fmicon:diamonds-outline",
	});
}

export default Component;

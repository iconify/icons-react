import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d2q2i-3pg.css';
import '../../css/d/d9iuge1qs.css';
import '../../css/f/fe2etrbnw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d2q2i-3pg"/><path class="d9iuge1qs"/><path class="fe2etrbnw"/></g>`,
		"fallback": "fmicon:colorfilter-outline",
	});
}

export default Component;

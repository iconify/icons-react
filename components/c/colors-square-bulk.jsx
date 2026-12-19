import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yuh4s2bik.css';
import '../../css/r/rrdv17b-n.css';
import '../../css/z/zjps7x0vd.css';
import '../../css/f/fwo8ayhzn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yuh4s2bik"/><path class="rrdv17b-n"/><path class="zjps7x0vd"/><path class="fwo8ayhzn"/></g>`,
		"fallback": "fmicon:colors-square-bulk",
	});
}

export default Component;

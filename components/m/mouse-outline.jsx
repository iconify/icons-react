import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cilxpwbyj.css';
import '../../css/w/w80h16b1t.css';
import '../../css/r/rv5s6abpk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cilxpwbyj"/><path class="w80h16b1t"/><path class="rv5s6abpk"/></g>`,
		"fallback": "fmicon:mouse-outline",
	});
}

export default Component;

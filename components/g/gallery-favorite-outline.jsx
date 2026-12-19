import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ezndfvp5n.css';
import '../../css/a/adz4tb6ku.css';
import '../../css/u/udapq8yrd.css';
import '../../css/q/qsfi4qbfj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ezndfvp5n"/><path class="adz4tb6ku"/><path class="udapq8yrd"/><path class="qsfi4qbfj"/></g>`,
		"fallback": "fmicon:gallery-favorite-outline",
	});
}

export default Component;

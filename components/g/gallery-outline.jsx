import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/e/ezndfvp5n.css';
import '../../css/q/qsfi4qbfj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="ezndfvp5n"/><path class="qsfi4qbfj"/></g>`,
		"fallback": "fmicon:gallery-outline",
	});
}

export default Component;

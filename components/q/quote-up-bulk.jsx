import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u-25w7wug.css';
import '../../css/d/dyt1e0-bg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u-25w7wug"/><path class="dyt1e0-bg"/></g>`,
		"fallback": "fmicon:quote-up-bulk",
	});
}

export default Component;

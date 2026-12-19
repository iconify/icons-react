import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u3rv4zdrr.css';
import '../../css/p/pvdt09tve.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u3rv4zdrr"/><path class="pvdt09tve"/></g>`,
		"fallback": "fmicon:pill-bulk",
	});
}

export default Component;

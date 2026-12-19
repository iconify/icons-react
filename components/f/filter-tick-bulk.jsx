import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f2u3k47an.css';
import '../../css/c/c-4d7vd2e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f2u3k47an"/><path class="c-4d7vd2e"/></g>`,
		"fallback": "fmicon:filter-tick-bulk",
	});
}

export default Component;

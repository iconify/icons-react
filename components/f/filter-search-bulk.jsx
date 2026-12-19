import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jd6hmzova.css';
import '../../css/c/c-4d7vd2e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jd6hmzova"/><path class="c-4d7vd2e"/></g>`,
		"fallback": "fmicon:filter-search-bulk",
	});
}

export default Component;

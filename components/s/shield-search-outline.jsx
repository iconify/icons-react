import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w0-gd1blf.css';
import '../../css/u/u14shiw9j.css';
import '../../css/j/jriu23igf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w0-gd1blf"/><path class="u14shiw9j"/><path class="jriu23igf"/></g>`,
		"fallback": "fmicon:shield-search-outline",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dyp8f0bax.css';
import '../../css/j/jud_pkbyg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dyp8f0bax"/><path class="jud_pkbyg"/></g>`,
		"fallback": "fmicon:search-favorite-bold",
	});
}

export default Component;

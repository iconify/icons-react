import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cletucckw.css';
import '../../css/k/kfc6kfhdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cletucckw"/><path class="kfc6kfhdy"/></g>`,
		"fallback": "fmicon:book-saved-bold",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c9kj64tda.css';
import '../../css/j/jqq5l6bul.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c9kj64tda"/><path class="jqq5l6bul"/></g>`,
		"fallback": "fmicon:broom-bold",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a7t26fbmw.css';
import '../../css/m/mltvgcc5t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a7t26fbmw"/><path class="mltvgcc5t"/></g>`,
		"fallback": "iconaut:print-landscape-long-solid",
	});
}

export default Component;

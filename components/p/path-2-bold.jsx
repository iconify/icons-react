import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u3ifj-8tp.css';
import '../../css/t/ttmz-bbql.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u3ifj-8tp"/><path class="ttmz-bbql"/></g>`,
		"fallback": "fmicon:path-2-bold",
	});
}

export default Component;

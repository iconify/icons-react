import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e9dk6pa9m.css';
import '../../css/k/k6r-mnqkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e9dk6pa9m"/><path class="k6r-mnqkz"/></g>`,
		"fallback": "fmicon:code-2-bold",
	});
}

export default Component;

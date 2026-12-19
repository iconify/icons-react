import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bf1v2ablz.css';
import '../../css/u/uwsd35bdh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bf1v2ablz"/><path class="uwsd35bdh"/></g>`,
		"fallback": "fmicon:candle-bulk",
	});
}

export default Component;

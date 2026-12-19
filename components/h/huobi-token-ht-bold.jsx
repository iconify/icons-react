import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r2v2tcc-p.css';
import '../../css/r/r5nagx7xo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r2v2tcc-p"/><path class="r5nagx7xo"/></g>`,
		"fallback": "fmicon:huobi-token-ht-bold",
	});
}

export default Component;

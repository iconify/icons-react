import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v0wj94bqg.css';
import '../../css/t/tnuh3wb6q.css';
import '../../css/y/ydwvdjbpp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v0wj94bqg"/><path class="tnuh3wb6q"/><path class="ydwvdjbpp"/></g>`,
		"fallback": "fmicon:directbox-send-bold",
	});
}

export default Component;

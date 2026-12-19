import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gcyik7hxi.css';
import '../../css/w/wwnuuv3es.css';
import '../../css/a/a4gwbj0vf.css';
import '../../css/n/nizxmvr0l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gcyik7hxi"/><path class="wwnuuv3es"/><path class="a4gwbj0vf"/><path class="nizxmvr0l"/></g>`,
		"fallback": "fmicon:star-2-bulk",
	});
}

export default Component;

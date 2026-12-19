import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jtombxbsl.css';
import '../../css/f/f450ytvbp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jtombxbsl"/><path class="f450ytvbp"/></g>`,
		"fallback": "fmicon:sms-star-bold",
	});
}

export default Component;

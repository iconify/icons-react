import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wqlqp4bkw.css';
import '../../css/g/g87k_q6wj.css';
import '../../css/b/book9sb4q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wqlqp4bkw"/><path class="g87k_q6wj"/><path class="book9sb4q"/></g>`,
		"fallback": "fmicon:heart-slash-outline",
	});
}

export default Component;

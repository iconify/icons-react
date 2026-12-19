import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r85aytb6l.css';
import '../../css/q/qzm6hxb2h.css';
import '../../css/q/q5orii75a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r85aytb6l"/><path class="qzm6hxb2h"/><path class="q5orii75a"/></g>`,
		"fallback": "fmicon:pause-circle-bulk",
	});
}

export default Component;

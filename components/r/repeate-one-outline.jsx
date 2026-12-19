import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/haq1j0b5g.css';
import '../../css/c/cduyxcb0r.css';
import '../../css/b/b4opcoitq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="haq1j0b5g"/><path class="cduyxcb0r"/><path class="b4opcoitq"/></g>`,
		"fallback": "fmicon:repeate-one-outline",
	});
}

export default Component;

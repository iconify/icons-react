import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vz1t5jb2g.css';
import '../../css/c/cahhk5bnq.css';
import '../../css/o/ou8_i9boj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vz1t5jb2g"/><path class="cahhk5bnq"/><path class="ou8_i9boj"/></g>`,
		"fallback": "fmicon:ship-bold",
	});
}

export default Component;

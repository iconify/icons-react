import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b2b_zfb0l.css';
import '../../css/g/ghq9dlbdl.css';
import '../../css/g/g0yvusbne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="b2b_zfb0l"/><path class="ghq9dlbdl"/><path class="g0yvusbne"/></g>`,
		"fallback": "fmicon:security-user-outline",
	});
}

export default Component;

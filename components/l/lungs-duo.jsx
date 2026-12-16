import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jsy7jzbjk.css';
import '../../css/c/c8fgw2b6a.css';
import '../../css/e/evw36hbvo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jsy7jzbjk"/><path class="c8fgw2b6a wm-a"/><path class="evw36hbvo"/></g>`,
		"fallback": "withicons:lungs-duo",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/evw36hbvo.css';
import '../../css/c/c8fgw2b6a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="evw36hbvo"/><path class="c8fgw2b6a wm-a"/></g>`,
		"fallback": "withicons:lungs",
	});
}

export default Component;

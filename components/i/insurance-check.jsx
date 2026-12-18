import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/roy46192b.css';
import '../../css/d/d8j4ycgep.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="roy46192b"/><path class="d8j4ycgep"/></g>`,
		"fallback": "nodo:insurance-check",
	});
}

export default Component;

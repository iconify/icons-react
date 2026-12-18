import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/roy46192b.css';
import '../../css/r/rshpmfbbe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="roy46192b"/><path class="rshpmfbbe"/></g>`,
		"fallback": "nodo:insurance-plus",
	});
}

export default Component;

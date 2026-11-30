import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rbf51t9dj.css';
import '../../css/a/ai7q5m0yy.css';
import '../../css/d/deerzsbja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rbf51t9dj"/><path class="ai7q5m0yy"/><path class="deerzsbja"/></g>`,
		"fallback": "kineticons:arrow-down-to-dot",
	});
}

export default Component;

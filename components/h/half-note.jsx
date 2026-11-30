import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iqli80b8l.css';
import '../../css/r/r7ywcbbwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="iqli80b8l"/><path class="r7ywcbbwk"/></g>`,
		"fallback": "kineticons:half-note",
	});
}

export default Component;

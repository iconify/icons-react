import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nbib5l08z.css';
import '../../css/c/c8ypqbc8z.css';
import '../../css/f/fpzkc4qma.css';
import '../../css/d/d_62o9boh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nbib5l08z"/><path class="c8ypqbc8z"/><path class="fpzkc4qma"/><path class="d_62o9boh"/></g>`,
		"fallback": "kineticons:gift",
	});
}

export default Component;

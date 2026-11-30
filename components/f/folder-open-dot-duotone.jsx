import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rssz2qbpu.css';
import '../../css/b/bozcviofp.css';
import '../../css/u/u2ohqhuni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rssz2qbpu"/><path class="bozcviofp"/><path class="u2ohqhuni"/></g>`,
		"fallback": "kineticons:folder-open-dot-duotone",
	});
}

export default Component;

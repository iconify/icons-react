import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/j/jko4tbcgr.css';
import '../../css/k/kpy8b8fze.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="jko4tbcgr"/><path class="kpy8b8fze"/><path class="n1xnc4fyw"/></g>`,
		"fallback": "kineticons:circle-chevrons-right-duotone",
	});
}

export default Component;

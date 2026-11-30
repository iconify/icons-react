import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/p0bbztbmj.css';
import '../../css/g/ghydq1b3m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="p0bbztbmj"/><path class="ghydq1b3m"/></g>`,
		"fallback": "kineticons:triangle-filled",
	});
}

export default Component;

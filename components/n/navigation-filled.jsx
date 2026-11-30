import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kyw0rn6ce.css';
import '../../css/h/h1ojqrq1r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kyw0rn6ce"/><path class="h1ojqrq1r"/></g>`,
		"fallback": "kineticons:navigation-filled",
	});
}

export default Component;

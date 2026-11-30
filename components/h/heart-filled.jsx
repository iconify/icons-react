import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nj_hrzbqu.css';
import '../../css/a/a-69001yk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nj_hrzbqu"/><path class="a-69001yk"/></g>`,
		"fallback": "kineticons:heart-filled",
	});
}

export default Component;

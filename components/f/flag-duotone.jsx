import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nllu60b9v.css';
import '../../css/m/m6dpgeoir.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nllu60b9v"/><path class="m6dpgeoir"/></g>`,
		"fallback": "kineticons:flag-duotone",
	});
}

export default Component;

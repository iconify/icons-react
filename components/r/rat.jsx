import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/temlpym5d.css';
import '../../css/d/d0dcecbsg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="temlpym5d"/><path class="d0dcecbsg wm-a"/></g>`,
		"fallback": "withicons:rat",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mbqlp1w6k.css';
import '../../css/l/l9qpd0bsa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mbqlp1w6k"/><path class="l9qpd0bsa wm-a"/></g>`,
		"fallback": "withicons:a-arrow-down-duo",
	});
}

export default Component;

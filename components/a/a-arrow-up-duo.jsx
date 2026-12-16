import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mbqlp1w6k.css';
import '../../css/v/v9lqegrhv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mbqlp1w6k"/><path class="v9lqegrhv wm-a"/></g>`,
		"fallback": "withicons:a-arrow-up-duo",
	});
}

export default Component;

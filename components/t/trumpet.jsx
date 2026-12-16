import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ijejc5g-y.css';
import '../../css/w/wbkrq8luj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ijejc5g-y"/><path class="wbkrq8luj wm-a"/></g>`,
		"fallback": "withicons:trumpet",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m883d4bwv.css';
import '../../css/z/zn7q-ccnq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m883d4bwv"/><path class="wm-a zn7q-ccnq"/></g>`,
		"fallback": "withicons:messages-square",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xia2dxbwa.css';
import '../../css/u/ur5z7tctv.css';
import '../../css/e/eisa2cb9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xia2dxbwa"/><path class="ur5z7tctv"/><path class="eisa2cb9u"/></g>`,
		"fallback": "kineticons:plane-takeoff-filled",
	});
}

export default Component;

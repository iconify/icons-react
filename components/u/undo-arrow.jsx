import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ytn63gonz.css';
import '../../css/z/z6fmb5bmm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ytn63gonz"/><path class="z6fmb5bmm"/></g>`,
		"fallback": "kineticons:undo-arrow",
	});
}

export default Component;

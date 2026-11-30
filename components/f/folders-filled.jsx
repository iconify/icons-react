import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pdkkti-gn.css';
import '../../css/y/yxz1-5b4p.css';
import '../../css/x/x7xjjq43t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pdkkti-gn"/><path class="yxz1-5b4p"/><path class="x7xjjq43t"/></g>`,
		"fallback": "kineticons:folders-filled",
	});
}

export default Component;

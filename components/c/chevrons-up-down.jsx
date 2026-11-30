import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yxg2r4dgm.css';
import '../../css/b/bjcj4bydq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yxg2r4dgm"/><path class="bjcj4bydq"/></g>`,
		"fallback": "kineticons:chevrons-up-down",
	});
}

export default Component;

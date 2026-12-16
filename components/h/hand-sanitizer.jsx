import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dsw0gkb3y.css';
import '../../css/u/uaudrsbah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dsw0gkb3y"/><path class="uaudrsbah wm-a"/></g>`,
		"fallback": "withicons:hand-sanitizer",
	});
}

export default Component;

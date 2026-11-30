import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wr1e08apd.css';
import '../../css/u/ubu85i2zk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wr1e08apd"/><path class="ubu85i2zk"/></g>`,
		"fallback": "kineticons:chevrons-right",
	});
}

export default Component;

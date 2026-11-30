import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c9arh1nhy.css';
import '../../css/h/h7nz00b-r.css';
import '../../css/m/mdusx5buj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c9arh1nhy"/><path class="h7nz00b-r"/><path class="mdusx5buj"/><path class="h7nz00b-r"/></g>`,
		"fallback": "kineticons:award-duotone",
	});
}

export default Component;

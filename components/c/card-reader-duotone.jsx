import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kste-rbxx.css';
import '../../css/b/bb8o8s4ta.css';
import '../../css/a/amylg02cv.css';
import '../../css/p/pkjrkhgdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kste-rbxx"/><path class="bb8o8s4ta"/><path class="kste-rbxx"/><path class="amylg02cv"/><path class="pkjrkhgdy"/></g>`,
		"fallback": "kineticons:card-reader-duotone",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h8iqrm1xa.css';
import '../../css/i/i9srlfber.css';
import '../../css/u/ukv68377l.css';
import '../../css/e/ein4b3bvy.css';
import '../../css/h/h5z3brl0k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="h8iqrm1xa"/><path class="i9srlfber"/><path class="ukv68377l"/><path class="ein4b3bvy"/><path class="h5z3brl0k"/></g>`,
		"fallback": "kineticons:store-filled",
	});
}

export default Component;

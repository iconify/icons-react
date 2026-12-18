import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lh2zdobce.css';
import '../../css/p/p0gvqjbqp.css';
import '../../css/s/s44d4s75b.css';
import '../../css/s/s8qxwdbgj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lh2zdobce"/><path class="p0gvqjbqp"/><path class="s44d4s75b"/><path class="s8qxwdbgj"/>`,
		"fallback": "pikaicons:stethoscope-duo-solid",
	});
}

export default Component;

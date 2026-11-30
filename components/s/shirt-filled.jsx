import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x31m9rbqz.css';
import '../../css/i/in1pyl7fq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="x31m9rbqz"/><path class="in1pyl7fq"/></g>`,
		"fallback": "kineticons:shirt-filled",
	});
}

export default Component;

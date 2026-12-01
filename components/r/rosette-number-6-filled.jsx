import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nio6o1b4m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nio6o1b4m"/>`,
		"fallback": "tabler:rosette-number-6-filled",
	});
}

export default Component;

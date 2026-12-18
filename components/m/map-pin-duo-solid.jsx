import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y7q_j3b9i.css';
import '../../css/g/g96cvn6eq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y7q_j3b9i"/><path class="g96cvn6eq"/>`,
		"fallback": "pikaicons:map-pin-duo-solid",
	});
}

export default Component;

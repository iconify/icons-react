import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q7jb6o8aq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q7jb6o8aq"/>`,
		"fallback": "pikaicons:volume-two",
	});
}

export default Component;

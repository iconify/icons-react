import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ymh2czk6o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ymh2czk6o"/>`,
		"fallback": "kineticons:bricks-logo-filled",
	});
}

export default Component;

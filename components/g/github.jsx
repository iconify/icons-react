import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f8l5rmb3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f8l5rmb3d"/>`,
		"fallback": "pikaicons:github",
	});
}

export default Component;

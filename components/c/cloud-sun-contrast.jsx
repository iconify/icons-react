import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ab3y9hnoq.css';
import '../../css/x/x_xzlybwj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ab3y9hnoq"/><path class="x_xzlybwj"/>`,
		"fallback": "pikaicons:cloud-sun-contrast",
	});
}

export default Component;

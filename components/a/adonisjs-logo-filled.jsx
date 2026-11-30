import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y963y-y_w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y963y-y_w"/>`,
		"fallback": "kineticons:adonisjs-logo-filled",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nje1pegzu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nje1pegzu"/>`,
		"fallback": "iconaut:flutter-solid",
	});
}

export default Component;

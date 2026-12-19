import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fwe3v3bvy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fwe3v3bvy"/>`,
		"fallback": "iconaut:stairs-down-solid",
	});
}

export default Component;

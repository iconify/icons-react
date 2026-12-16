import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oufo_-9-u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oufo_-9-u"/>`,
		"fallback": "meteor-icons:gmail",
	});
}

export default Component;

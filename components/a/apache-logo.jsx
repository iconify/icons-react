import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ugpz8-0xb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ugpz8-0xb"/>`,
		"fallback": "kineticons:apache-logo",
	});
}

export default Component;

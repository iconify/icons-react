import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ayu6s4bcj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ayu6s4bcj"/>`,
		"fallback": "kineticons:solid-logo",
	});
}

export default Component;

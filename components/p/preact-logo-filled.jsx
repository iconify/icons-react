import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yafx1lxno.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yafx1lxno"/>`,
		"fallback": "kineticons:preact-logo-filled",
	});
}

export default Component;

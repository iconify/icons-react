import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o0b8kkb8e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o0b8kkb8e"/>`,
		"fallback": "kineticons:decap-cms-logo-filled",
	});
}

export default Component;

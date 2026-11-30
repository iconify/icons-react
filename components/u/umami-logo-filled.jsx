import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bnw9sybzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bnw9sybzw"/>`,
		"fallback": "kineticons:umami-logo-filled",
	});
}

export default Component;

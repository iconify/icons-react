import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zp7c07-9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zp7c07-9u"/>`,
		"fallback": "kineticons:contentstack-logo",
	});
}

export default Component;

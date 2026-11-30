import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nord2e6eb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nord2e6eb"/>`,
		"fallback": "kineticons:zend-logo-filled",
	});
}

export default Component;
